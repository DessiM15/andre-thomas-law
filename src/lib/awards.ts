/**
 * Recognition the attorney has received from outside organizations.
 *
 * One entry per award, newest last. Everything that shows an award reads
 * this list: the Recognition section on the homepage and the About page,
 * the `/awards` page, the attorney's bio, the footer strip, and the
 * `award` property in structured data. Adding an honor is one new entry.
 *
 * Texas attorney advertising rules treat an award as a statement about the
 * lawyer, so each one says who gave it and for what year. `category` and
 * `badge` are optional because not every organization issues them.
 */

import { SITE_URL } from "@/lib/firm";
import type { Lang } from "@/lib/i18n";

export type AwardCopy = {
  /** One sentence saying who was recognized, by whom, for what, and when. */
  summary: string;
  /** Practice area the award names, if it names one. */
  category?: string;
  badgeAlt: string;
  /** Only where the award has a `profileUrl`. */
  profileCta?: string;
  /** The next three only where the award has a `video`. */
  /** Accessible name of the play button. */
  play?: string;
  /** `title` of the player once it loads. */
  videoTitle?: string;
  thumbAlt?: string;
};

export type Award = {
  key: string;
  /** The awarding organization. Never translated. */
  org: string;
  /** The honor as the organization words it. */
  honor: string;
  year?: number;
  /**
   * The attorney's profile on the organization's own site. Optional: some
   * organizations publish the write-up after they issue the badge. Once it
   * is set, the link appears and the URL joins the schema's `sameAs`.
   */
  profileUrl?: string;
  video?: {
    youtubeId: string;
    /** Under `public/awards/`. A local copy, so nothing loads from YouTube until play. */
    thumb: string;
    width: number;
    height: number;
  };
  /** The organization's official badge, under `public/awards/`. */
  badge?: { src: string; width: number; height: number };
  copy: Record<Lang, AwardCopy>;
};

export const awards: Award[] = [
  {
    key: "elite-lawyer",
    org: "Elite Lawyer",
    honor: "Elite Lawyer",
    year: 2026,
    profileUrl: "https://www.elitelawyer.com/profile/17443-andre-thomas",
    video: {
      youtubeId: "Kq2XE-BjhAg",
      thumb: "/awards/andre-thomas-named-elite-lawyer-video.webp",
      width: 1280,
      height: 720,
    },
    /** The badge Elite Lawyer issued, unaltered. It names the year and category itself. */
    badge: {
      src: "/awards/elite-lawyer-andre-thomas-personal-injury-2026.png",
      width: 279,
      height: 328,
    },
    copy: {
      en: {
        summary:
          "Houston personal injury attorney Andre Thomas has been named a 2026 Elite Lawyer in personal injury.",
        category: "Personal Injury",
        profileCta: "View the Elite Lawyer profile",
        play: "Play video: Andre Thomas Named an Elite Lawyer",
        videoTitle: "Andre Thomas Named an Elite Lawyer",
        thumbAlt:
          "Still from the Elite Lawyer announcement video: a presenter beside a portrait of Houston personal injury attorney Andre Thomas.",
        badgeAlt: "Elite Lawyer 2026 badge: Andre Thomas, Personal Injury",
      },
      es: {
        summary:
          "Andre Thomas, abogado de lesiones personales en Houston, fue nombrado Elite Lawyer 2026 en lesiones personales.",
        category: "Lesiones personales",
        profileCta: "Ver el perfil en Elite Lawyer",
        play: "Reproducir el video: Andre Thomas Named an Elite Lawyer",
        videoTitle: "Andre Thomas Named an Elite Lawyer",
        thumbAlt:
          "Imagen del video de anuncio de Elite Lawyer: un presentador junto a un retrato de Andre Thomas, abogado de lesiones personales en Houston.",
        badgeAlt: "Insignia Elite Lawyer 2026: Andre Thomas, lesiones personales",
      },
    },
  },
  {
    key: "mylegalwin-top-attorneys",
    org: "MyLegalWin",
    /** As the badge words it. It names no practice area, so neither do we. */
    honor: "Top Attorneys in America",
    year: 2026,
    // No `profileUrl` yet: MyLegalWin had not published its write-up when the
    // badge arrived (December 2026). Add it here when the attorney sends it.
    /** The badge MyLegalWin issued, unaltered, resized in proportion only. */
    badge: {
      src: "/awards/mylegalwin-top-attorneys-in-america-2026-andre-thomas.png",
      width: 800,
      height: 886,
    },
    copy: {
      en: {
        summary:
          "MyLegalWin named Houston attorney Andre Thomas to its 2026 Top Attorneys in America.",
        profileCta: "View the MyLegalWin profile",
        badgeAlt: "MyLegalWin 2026 badge: Top Attorneys in America",
      },
      es: {
        summary:
          "MyLegalWin incluyó a Andre Thomas, abogado en Houston, entre sus Top Attorneys in America de 2026.",
        profileCta: "Ver el perfil en MyLegalWin",
        badgeAlt: "Insignia MyLegalWin 2026: Top Attorneys in America",
      },
    },
  },
];

/** The team member every award on this list was given to. */
export const AWARD_RECIPIENT_ID = "andre-thomas";

/**
 * One `@id` for the attorney wherever structured data names him: the
 * site-wide firm schema, his bio, and the awards page. Sharing it tells
 * Google the three describe one person.
 */
export const ATTORNEY_SCHEMA_ID = `${SITE_URL}/team/${AWARD_RECIPIENT_ID}#person`;

/**
 * How an award reads in structured data, always naming who gave it:
 * "Elite Lawyer, Personal Injury, 2026" and
 * "MyLegalWin Top Attorneys in America, 2026".
 */
export const awardSchemaName = (a: Award) =>
  [a.honor.includes(a.org) ? a.honor : `${a.org} ${a.honor}`, a.copy.en.category, a.year]
    .filter(Boolean)
    .join(", ");

/** The organizations' own pages about the attorney, for `sameAs`. */
export const awardProfileUrls = (): string[] =>
  awards.flatMap((a) => (a.profileUrl ? [a.profileUrl] : []));

/** The honor with its year, as a heading: "Top Attorneys in America 2026". */
export const awardTitle = (a: Award) => [a.honor, a.year].filter(Boolean).join(" ");

/**
 * Copy that belongs to the recognition as a whole rather than to one award:
 * the shared section, the `/awards` page, the bio block, and the footer.
 */
export type RecognitionCopy = {
  eyebrow: string;
  /** The shared section's `h2`, as art-directed lines. */
  titleLines: string[];
  body: string;
  awardedBy: string;
  yearLabel: string;
  categoryLabel: string;
  /** Link from the section, the bio, and the footer to the awards page. */
  seeAll: string;
  /** Heading over the footer's badges. */
  footerHeading: string;
  /** Heading over the badges on the attorney's bio. */
  bioEyebrow: string;
  page: {
    title: string;
    description: string;
    crumb: string;
    eyebrow: string;
    titleLines: string[];
    lede: string;
    /** Attorney-advertising note under the list. */
    note: string;
    bioCta: string;
  };
};

export const recognition: Record<Lang, RecognitionCopy> = {
  en: {
    eyebrow: "Recognition",
    titleLines: ["Andre Thomas,", "recognized twice in 2026."],
    body:
      "Houston personal injury attorney Andre Thomas was named a 2026 Elite Lawyer in personal injury and one of MyLegalWin's 2026 Top Attorneys in America. Watch the announcement from Elite Lawyer.",
    awardedBy: "Awarded by",
    yearLabel: "Year",
    categoryLabel: "Practice area",
    seeAll: "See all awards and recognition",
    footerHeading: "Awards & recognition",
    bioEyebrow: "Awards & recognition",
    page: {
      title: "Andre Thomas Attorney Awards & Recognition | Houston Injury Lawyer",
      description:
        "Awards earned by Houston personal injury attorney Andre Thomas: 2026 Elite Lawyer in personal injury and MyLegalWin's 2026 Top Attorneys in America.",
      crumb: "Awards",
      eyebrow: "Awards & recognition",
      titleLines: ["Attorney Andre Thomas:", "Awards and Recognition"],
      lede:
        "The honors outside organizations have given Houston personal injury attorney Andre Thomas, each listed with who awarded it and the year.",
      note:
        "Each honor is listed as the awarding organization words it, with the organization and the year. Recognition of an attorney does not guarantee the result of any case.",
      bioCta: "Read Andre Thomas's bio",
    },
  },
  es: {
    eyebrow: "Reconocimiento",
    titleLines: ["Andre Thomas,", "reconocido dos veces en 2026."],
    body:
      "Andre Thomas, abogado de lesiones personales en Houston, fue nombrado Elite Lawyer 2026 en lesiones personales y figura entre los Top Attorneys in America 2026 de MyLegalWin. Vea el anuncio de Elite Lawyer.",
    awardedBy: "Otorgado por",
    yearLabel: "Año",
    categoryLabel: "Área de práctica",
    seeAll: "Ver todos los premios y reconocimientos",
    footerHeading: "Premios y reconocimientos",
    bioEyebrow: "Premios y reconocimientos",
    page: {
      title: "Premios y reconocimientos del abogado Andre Thomas | Houston",
      description:
        "Reconocimientos de Andre Thomas, abogado de lesiones personales en Houston: Elite Lawyer 2026 en lesiones personales y Top Attorneys in America 2026 de MyLegalWin.",
      crumb: "Premios",
      eyebrow: "Premios y reconocimientos",
      titleLines: ["Abogado Andre Thomas:", "premios y reconocimientos"],
      lede:
        "Los honores que organizaciones externas han otorgado a Andre Thomas, abogado de lesiones personales en Houston, cada uno con quién lo otorgó y el año.",
      note:
        "Cada honor aparece con las palabras de la organización que lo otorga, junto con la organización y el año. El reconocimiento a un abogado no garantiza el resultado de ningún caso.",
      bioCta: "Leer la biografía de Andre Thomas",
    },
  },
};
