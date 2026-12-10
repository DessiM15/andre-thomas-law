import Image from "next/image";
import Link from "next/link";
import { awards, recognition } from "@/lib/awards";
import { path, type Lang } from "@/lib/i18n";

/**
 * Every badge the attorney has been issued, in a row, linking to the awards
 * page. Used on his bio and in the footer.
 *
 * The badges are transparent PNGs with dark outer edges, drawn for a light
 * page. On the navy footer each sits on its own paper tile so it reads as
 * issued; nothing about the artwork itself is changed, which is what the
 * organizations' usage rules ask for.
 */
export default function AwardBadges({
  lang,
  tone = "light",
  className = "",
}: {
  lang: Lang;
  /** The field it sits on. */
  tone?: "light" | "dark";
  className?: string;
}) {
  const withBadge = awards.filter((a) => a.badge);
  if (withBadge.length === 0) return null;
  const r = recognition[lang];

  return (
    <div className={className}>
      <ul className="flex flex-wrap items-center gap-5">
        {withBadge.map((award) => (
          <li key={award.key} className={tone === "dark" ? "bg-paper p-2.5" : ""}>
            <Image
              src={award.badge!.src}
              alt={award.copy[lang].badgeAlt}
              width={award.badge!.width}
              height={award.badge!.height}
              sizes="120px"
              className={tone === "dark" ? "h-20 w-auto" : "h-28 w-auto"}
            />
          </li>
        ))}
      </ul>
      <Link
        href={path("awards", lang)}
        className={`group mt-6 inline-flex items-center gap-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] ${
          tone === "dark" ? "text-paper hover:text-gold-400" : "text-ink-800"
        }`}
      >
        {r.seeAll}
        <span className="h-px w-12 bg-gold-500 transition-all duration-500 group-hover:w-20" />
      </Link>
    </div>
  );
}
