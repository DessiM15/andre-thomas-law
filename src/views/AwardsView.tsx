import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTABand from "@/components/CTABand";
import NewTab from "@/components/NewTab";
import PageHeader from "@/components/PageHeader";
import VideoFacade from "@/components/VideoFacade";
import { GoldRule, Reveal } from "@/components/Reveal";
import {
  ATTORNEY_SCHEMA_ID,
  AWARD_RECIPIENT_ID,
  awardProfileUrls,
  awards,
  awardSchemaName,
  awardTitle,
  recognition,
} from "@/lib/awards";
import { content } from "@/lib/content";
import { firm, SITE_URL } from "@/lib/firm";
import { path, teamPath, type Lang } from "@/lib/i18n";

/**
 * The `/awards` page: one place that lists every honor the attorney holds,
 * so a search for his name and "awards" has a page of its own to land on.
 *
 * Read entirely from `lib/awards.ts`. Each award says who gave it and for
 * what year, in the organization's own words, which is what the Texas
 * advertising rules ask of any statement about a lawyer's recognition.
 */
export default function AwardsView({ lang }: { lang: Lang }) {
  const c = content(lang);
  const r = recognition[lang];
  const p = r.page;
  const self = path("awards", lang);

  // The page is about a person, so the markup says so: a WebPage whose
  // subject is the attorney, carrying the full list under `award`.
  const json = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: `${SITE_URL}${self}`,
    name: p.title,
    description: p.description,
    inLanguage: lang,
    mainEntity: {
      "@type": "Person",
      "@id": ATTORNEY_SCHEMA_ID,
      name: firm.attorney,
      jobTitle: lang === "es" ? "Abogado" : "Attorney",
      url: `${SITE_URL}${teamPath(AWARD_RECIPIENT_ID, lang)}`,
      award: awards.map(awardSchemaName),
      sameAs: awardProfileUrls(),
      worksFor: { "@type": "LegalService", name: firm.name, url: SITE_URL },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
      />
      <Breadcrumbs
        trail={[
          { name: c.schema.home, href: path("home", lang) },
          { name: p.crumb, href: self },
        ]}
      />

      <PageHeader eyebrow={p.eyebrow} n="01" title={p.titleLines} lede={p.lede} />

      <section className="bg-paper py-16 md:py-24">
        <div className="container-x">
          <ul>
            {awards.map((award, i) => {
              const a = award.copy[lang];
              const facts: { label: string; value: string }[] = [
                { label: r.awardedBy, value: award.org },
                ...(award.year ? [{ label: r.yearLabel, value: String(award.year) }] : []),
                ...(a.category ? [{ label: r.categoryLabel, value: a.category }] : []),
              ];
              return (
                <li
                  key={award.key}
                  id={award.key}
                  className={`scroll-mt-28 ${i > 0 ? "mt-16 border-t border-paper-edge pt-16 md:mt-20 md:pt-20" : ""}`}
                >
                  <Reveal className="grid gap-10 md:grid-cols-12 md:items-start md:gap-12">
                    {award.badge && (
                      <div className="md:col-span-3">
                        <Image
                          src={award.badge.src}
                          alt={a.badgeAlt}
                          width={award.badge.width}
                          height={award.badge.height}
                          sizes="(max-width: 768px) 180px, 240px"
                          priority={i === 0}
                          className="h-auto w-44 md:w-56"
                        />
                      </div>
                    )}
                    <div className={award.badge ? "md:col-span-8 md:col-start-5" : "md:col-span-12"}>
                      <h2 className="font-display text-[clamp(1.9rem,4.4vw,3.2rem)] leading-[1.08] text-ink-900">
                        {awardTitle(award)}
                      </h2>
                      <GoldRule className="mt-7 w-32" />
                      <p className="mt-7 max-w-2xl text-[1.05rem] leading-relaxed text-ink-800/85">
                        {a.summary}
                      </p>

                      <dl className="mt-9 flex flex-wrap gap-x-12 gap-y-6">
                        {facts.map((f) => (
                          <div key={f.label}>
                            <dt className="eyebrow text-gold-800">{f.label}</dt>
                            <dd className="mt-1 font-display text-xl text-ink-900">{f.value}</dd>
                          </div>
                        ))}
                      </dl>

                      {award.profileUrl && a.profileCta && (
                        <a
                          href={award.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group mt-10 inline-flex items-center gap-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ink-800"
                        >
                          {a.profileCta}
                          <span className="h-px w-12 bg-gold-500 transition-all duration-500 group-hover:w-20" />
                          <NewTab lang={lang} />
                        </a>
                      )}

                      {award.video && a.thumbAlt && a.play && a.videoTitle && (
                        <div className="mt-12 max-w-2xl">
                          <VideoFacade
                            youtubeId={award.video.youtubeId}
                            thumb={award.video.thumb}
                            thumbAlt={a.thumbAlt}
                            playLabel={a.play}
                            title={a.videoTitle}
                          />
                        </div>
                      )}
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>

          <div className="mt-16 border-t border-paper-edge pt-10 md:mt-20">
            <p className="max-w-2xl text-sm leading-relaxed text-ink-800/70">{p.note}</p>
            <Link
              href={teamPath(AWARD_RECIPIENT_ID, lang)}
              className="group mt-8 inline-flex items-center gap-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ink-800"
            >
              {p.bioCta}
              <span className="h-px w-12 bg-gold-500 transition-all duration-500 group-hover:w-20" />
            </Link>
          </div>
        </div>
      </section>

      <CTABand lang={lang} n="02" />
    </>
  );
}
