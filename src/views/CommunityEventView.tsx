import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTABand from "@/components/CTABand";
import NewTab from "@/components/NewTab";
import PageHeader from "@/components/PageHeader";
import { Eyebrow, GoldRule, Reveal } from "@/components/Reveal";
import { content } from "@/lib/content";
import {
  eventEnd,
  eventFlyer,
  eventStart,
  type CommunityEvent,
} from "@/lib/community";
import { firm, SITE_URL } from "@/lib/firm";
import { communityPath, path, type Lang } from "@/lib/i18n";

/**
 * One community event.
 *
 * Every event renders through this, so the next drive is an entry in
 * `lib/community.ts` and nothing else. The recap section is absent until
 * that entry grows a `recap` or `photos` field, at which point it leads the
 * page and the sections under it renumber and trade backgrounds to suit.
 */
type SectionKey = "whenWhere" | "how" | "why" | "recap" | "ask" | "cta";

export default function CommunityEventView({
  lang,
  event,
}: {
  lang: Lang;
  event: CommunityEvent;
}) {
  const c = content(lang);
  const hub = c.pages.community;
  const e = event.copy[lang];
  const hasRecap = Boolean(e.recap || event.photos?.length);
  const flyer = eventFlyer(event, lang);

  /**
   * The running numerals down the left of every section on this site. Listed
   * rather than counted inline so dropping the recap in later renumbers the
   * sections under it instead of leaving a gap where it used to be.
   */
  const order: SectionKey[] = [
    ...(hasRecap ? (["recap"] as const) : []),
    "whenWhere",
    "how",
    "why",
    "ask",
    "cta",
  ];
  const n = (key: SectionKey) => String(order.indexOf(key) + 2).padStart(2, "0");

  /**
   * `Event` markup. This is the piece that earns the event rich result and
   * the Google "things to do" surfaces, which is most of why this page
   * exists before November 21 rather than after it.
   *
   * `endDate` is stated even though the copy says "until the turkeys are
   * gone": the markup requires a real end, and an event with no end is
   * treated as malformed rather than as open-ended.
   */
  const selfPath = communityPath(event.slug[lang], lang);
  // Photographs of the day first, then the flyer: the first image is the
  // one a rich result shows.
  const images = [
    ...(event.photos ?? []).map((p) => `${SITE_URL}${p.src}`),
    ...(flyer ? [`${SITE_URL}${flyer.src}`] : []),
  ];
  const firmOrganizer = {
    "@type": "LegalService",
    name: firm.name,
    url: "https://andrethomaslaw.com",
    telephone: "+1-713-212-3003",
  };
  const coHostOrganizer = (name: string) => ({ "@type": "Organization", name });
  const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.schema.name,
    description: event.schema.description,
    startDate: eventStart(event),
    endDate: eventEnd(event),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: `${SITE_URL}${selfPath}`,
    inLanguage: lang,
    ...(images.length ? { image: images } : {}),
    location: {
      "@type": "Place",
      name: event.place?.name ?? firm.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: event.place?.streetAddress ?? "13201 Northwest Fwy Ste 485",
        addressLocality: event.place?.locality ?? "Houston",
        addressRegion: event.place?.region ?? "TX",
        postalCode: event.place?.postalCode ?? "77040",
        addressCountry: "US",
      },
    },
    organizer: event.coHost ? [firmOrganizer, coHostOrganizer(event.coHost.name)] : firmOrganizer,
    // Optional, but Search Console flags the event without it. The firm's
    // own people ran the drive, so the firm is who "performed" it.
    performer: { "@type": "Organization", name: firm.name },
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      validFrom: `${event.announced}T00:00:00-06:00`,
      url: `${SITE_URL}${selfPath}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />
      <Breadcrumbs
        trail={[
          { name: c.schema.home, href: path("home", lang) },
          { name: c.schema.community, href: path("community", lang) },
          { name: e.name, href: selfPath },
        ]}
      />

      <PageHeader
        eyebrow={e.eyebrow}
        n="01"
        title={e.titleLines}
        lede={e.lede}
        crumb={{ label: hub.crumb, href: path("community", lang) }}
      />

      {/*
        After the event: the recap and the photographs. Absent until the entry
        in `lib/community.ts` carries them, and first on the page once it
        does. Somebody arriving after the drive wants to see how it went, not
        when to show up, so the announcement's sections follow as the record.
      */}
      {hasRecap && (
        <section aria-labelledby="recap" className="bg-paper py-16 md:py-24">
          <div className="container-x">
            {e.recap && (
              <div className="grid gap-10 md:grid-cols-12 md:gap-12">
                <Reveal className="md:col-span-5">
                  <Eyebrow n={n("recap")}>{e.recap.eyebrow}</Eyebrow>
                  <h2
                    id="recap"
                    className="mt-6 font-display text-[clamp(1.9rem,4.4vw,3.2rem)] leading-[1.08] text-ink-900"
                  >
                    {e.recap.title}
                  </h2>
                  <GoldRule className="mt-8 w-32" />
                </Reveal>
                <Reveal delay={0.08} className="md:col-span-6 md:col-start-7">
                  <div className="space-y-6 text-[1.05rem] leading-relaxed text-ink-800/85">
                    {e.recap.body.map((para) => (
                      <p key={para.slice(0, 24)}>{para}</p>
                    ))}
                  </div>
                </Reveal>
              </div>
            )}

            {/*
              The mosaic. A wide photograph holds 16:9 across two columns and
              sets its row's height; a narrow one beside it stretches to that
              height instead of keeping 4:3 and leaving a gap underneath. On
              its own row, or in one column, the narrow cell falls back to
              4:3, because there the percentage height has nothing to resolve
              against and the aspect ratio takes over.
            */}
            {event.photos && event.photos.length > 0 && (
              <div className="mt-12 grid gap-3 sm:grid-cols-2 md:mt-16 md:grid-cols-3">
                {event.photos.map((photo, i) => (
                  <Reveal
                    key={photo.src}
                    delay={i * 0.06}
                    className={photo.wide ? "sm:col-span-2" : ""}
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-ink-950 ${
                        photo.wide ? "aspect-[16/9]" : "aspect-[4/3] md:h-full"
                      }`}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt[lang]}
                        fill
                        priority={i === 0}
                        sizes={
                          photo.wide
                            ? "(max-width: 640px) 92vw, 60vw"
                            : "(max-width: 640px) 92vw, (max-width: 768px) 46vw, 30vw"
                        }
                        className="object-cover"
                        style={photo.position ? { objectPosition: photo.position } : undefined}
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* The flyer, and the four things somebody actually needs to know */}
      <section
        aria-labelledby="when-where"
        className={`${hasRecap ? "border-t border-paper-edge bg-paper-warm" : "bg-paper"} py-16 md:py-24`}
      >
        <div className="container-x grid gap-12 md:grid-cols-12 md:items-start md:gap-12">
          <Reveal className="md:col-span-5">
            {flyer && (
              <div
                className="relative mx-auto w-full max-w-sm bg-ink-950 md:max-w-none"
                style={{
                  aspectRatio: `${flyer.width} / ${flyer.height}`,
                }}
              >
                <Image
                  src={flyer.src}
                  alt={e.flyerAlt}
                  fill
                  priority={!hasRecap}
                  sizes="(max-width: 768px) 90vw, 38vw"
                  className="object-contain"
                />
                <div className="pointer-events-none absolute inset-0 border border-gold-500/30" />
              </div>
            )}
          </Reveal>

          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <Eyebrow n={n("whenWhere")}>{e.whenWhereEyebrow}</Eyebrow>
              <h2
                id="when-where"
                className="mt-6 font-display text-[clamp(1.9rem,4.4vw,3.2rem)] leading-[1.08] text-ink-900"
              >
                {e.whenWhereTitle}
              </h2>
            </Reveal>

            <GoldRule className="mt-8 w-32" />

            <Reveal delay={0.08}>
              <dl className="mt-10 space-y-7">
                {e.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="border-t border-paper-edge pt-6 first:border-t-0 first:pt-0"
                  >
                    <dt className="eyebrow text-gold-800">{fact.label}</dt>
                    <dd className="mt-3 space-y-1 text-[1.05rem] leading-relaxed text-ink-800/85">
                      {fact.value.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>

              <a
                href={event.place?.mapsUrl ?? firm.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-9 inline-flex items-center gap-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ink-800"
              >
                {e.directions}
                <span className="h-px w-12 bg-gold-500 transition-all duration-500 group-hover:w-20" />
                <NewTab lang={lang} />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        aria-labelledby="how-it-works"
        className={`border-t border-paper-edge ${hasRecap ? "bg-paper" : "bg-paper-warm"} py-16 md:py-24`}
      >
        <div className="container-x">
          <Reveal>
            <Eyebrow n={n("how")}>{e.howEyebrow}</Eyebrow>
            <h2
              id="how-it-works"
              className="mt-6 max-w-2xl font-display text-[clamp(1.9rem,4.4vw,3.2rem)] leading-[1.08] text-ink-900"
            >
              {e.howTitle}
            </h2>
          </Reveal>

          <GoldRule className="mt-10 w-full" />

          <div className="grid md:grid-cols-3">
            {e.steps.map((step, i) => (
              <Reveal
                key={step.title}
                delay={i * 0.08}
                className="border-b border-paper-edge py-9 last:border-b-0 md:border-b-0 md:border-r md:px-8 md:py-10 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
              >
                <span aria-hidden className="font-display text-3xl text-gold-700">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-display text-2xl leading-snug text-ink-900">
                  {step.title}
                </h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-800/75">
                  {step.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why, on navy, because this is the part that is about the firm */}
      <section
        aria-labelledby="why-we-do-this"
        className="grain relative overflow-hidden bg-ink-950 py-16 text-paper md:py-24"
      >
        <div className="container-x relative grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <Reveal>
              <Eyebrow n={n("why")} tone="light">
                {e.whyEyebrow}
              </Eyebrow>
              <h2
                id="why-we-do-this"
                className="mt-6 font-display text-[clamp(1.9rem,4.4vw,3.2rem)] leading-[1.06]"
              >
                {e.whyTitle}
              </h2>
            </Reveal>
            <GoldRule className="mt-8 w-32" />
          </div>

          <Reveal delay={0.08} className="md:col-span-6 md:col-start-7">
            <div className="space-y-6 text-[1.05rem] leading-relaxed text-ink-200">
              {e.whyBody.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Questions */}
      <section
        aria-labelledby="questions"
        className="border-t border-paper-edge bg-paper py-16 md:py-24"
      >
        <div className="container-x">
          <Reveal>
            <Eyebrow n={n("ask")}>{e.askEyebrow}</Eyebrow>
            <h2
              id="questions"
              className="mt-6 max-w-2xl font-display text-[clamp(1.9rem,4.4vw,3.2rem)] leading-[1.08] text-ink-900"
            >
              {e.askTitle}
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-ink-800/85">
              {e.askBody}
            </p>

            <a
              href={firm.phoneHref}
              className="group relative mt-9 inline-block overflow-hidden bg-gold-500 px-7 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ink-950 transition-transform duration-300 hover:-translate-y-px"
            >
              <span className="relative z-10">{e.askCta}</span>
              <span className="absolute inset-0 -translate-x-full bg-gold-200 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" />
            </a>

            <p className="mt-10 max-w-xl text-sm leading-relaxed text-ink-800/70">
              {hub.note}
            </p>
          </Reveal>
        </div>
      </section>

      <CTABand lang={lang} n={n("cta")} />
    </>
  );
}
