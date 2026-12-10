import Image from "next/image";
import Link from "next/link";
import NewTab from "@/components/NewTab";
import VideoFacade from "@/components/VideoFacade";
import { Eyebrow, GoldRule, MaskLines, Reveal } from "@/components/Reveal";
import { awards, recognition } from "@/lib/awards";
import { path, type Lang } from "@/lib/i18n";

/**
 * The attorney's outside recognition: every award with its badge, who gave
 * it and for what year, plus the one announcement video there is.
 *
 * Shared by the homepage and the About page so the two cannot drift. All of
 * it is read from `lib/awards.ts`; a new entry there appears here as another
 * row, and its profile link appears once the entry carries a `profileUrl`.
 */
export default function Recognition({
  lang,
  n,
  tone = "paper",
}: {
  lang: Lang;
  n: string;
  /** The field it sits on, chosen to alternate with its neighbors. */
  tone?: "paper" | "warm";
}) {
  if (awards.length === 0) return null;
  const r = recognition[lang];
  const featured = awards.find((a) => a.video);
  const fc = featured?.copy[lang];

  return (
    <section
      id="recognition"
      className={`border-t border-paper-edge ${tone === "warm" ? "bg-paper-warm" : "bg-paper"} py-20 md:py-28`}
    >
      <div className="container-x grid gap-12 md:grid-cols-12 md:items-center md:gap-12">
        <div className="md:col-span-5">
          <Reveal>
            <Eyebrow n={n}>{r.eyebrow}</Eyebrow>
          </Reveal>
          <MaskLines
            as="h2"
            className="mt-6 font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.08] text-ink-900"
            lines={r.titleLines}
          />

          <GoldRule className="mt-8 w-32" />

          <Reveal delay={0.08}>
            <p className="mt-8 max-w-md text-[1.05rem] leading-relaxed text-ink-800/85">
              {r.body}
            </p>

            <ul className="mt-9 space-y-8">
              {awards.map((award) => {
                const a = award.copy[lang];
                // The organization is left out where the honor is already its
                // name, so the row does not read "Elite Lawyer / Elite Lawyer".
                const facts = [award.honor === award.org ? null : award.org, award.year, a.category]
                  .filter(Boolean)
                  .join(" · ");
                return (
                  <li key={award.key} className="flex items-center gap-6">
                    {award.badge && (
                      <Image
                        src={award.badge.src}
                        alt={a.badgeAlt}
                        width={award.badge.width}
                        height={award.badge.height}
                        sizes="130px"
                        className="h-28 w-auto shrink-0 md:h-32"
                      />
                    )}
                    <div>
                      <h3 className="font-display text-xl leading-snug text-ink-900">
                        {award.honor}
                      </h3>
                      <p className="eyebrow mt-2 leading-relaxed text-gold-800">{facts}</p>
                      {award.profileUrl && a.profileCta && (
                        <a
                          href={award.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline mt-3 inline-block text-sm text-ink-800"
                        >
                          {a.profileCta} <span aria-hidden>↗</span>
                          <NewTab lang={lang} />
                        </a>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>

            <Link
              href={path("awards", lang)}
              className="group mt-10 inline-flex items-center gap-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ink-800"
            >
              {r.seeAll}
              <span className="h-px w-12 bg-gold-500 transition-all duration-500 group-hover:w-20" />
            </Link>
          </Reveal>
        </div>

        {featured?.video && fc?.thumbAlt && fc.play && fc.videoTitle && (
          <Reveal delay={0.12} className="md:col-span-7">
            <VideoFacade
              youtubeId={featured.video.youtubeId}
              thumb={featured.video.thumb}
              thumbAlt={fc.thumbAlt}
              playLabel={fc.play}
              title={fc.videoTitle}
            />
          </Reveal>
        )}
      </div>
    </section>
  );
}
