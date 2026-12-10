import type { MetadataRoute } from "next";
import { content, getPracticeAreaByKey } from "@/lib/content";
import { SITE_URL } from "@/lib/firm";
import { events } from "@/lib/community";
import { areaPath, communityPath, jobPath, routes, teamPath, type RouteKey } from "@/lib/i18n";
import { liveJobs } from "@/lib/jobs";
import { team, TEAM_PLACEHOLDER } from "@/lib/team";

/** Daily, so an expired opening leaves the sitemap the day it closes. */
export const revalidate = 86400;

/**
 * Both languages, with `alternates.languages` on every entry — the sitemap
 * half of the hreflang signal. Google wants the relationship declared in
 * both places, and a Spanish page that only appears in the head risks being
 * treated as a duplicate of its English twin.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const abs = (p: string) => `${SITE_URL}${p === "/" ? "" : p}`;

  const core: { key: RouteKey; priority: number; changeFrequency: "monthly" | "yearly" }[] = [
    { key: "home", priority: 1, changeFrequency: "monthly" },
    { key: "practiceAreas", priority: 0.9, changeFrequency: "monthly" },
    { key: "about", priority: 0.8, changeFrequency: "yearly" },
    { key: "reviews", priority: 0.7, changeFrequency: "monthly" },
    { key: "contact", priority: 0.9, changeFrequency: "yearly" },
    { key: "accessibility", priority: 0.3, changeFrequency: "yearly" },
    { key: "careers", priority: 0.5, changeFrequency: "monthly" },
    { key: "community", priority: 0.6, changeFrequency: "monthly" },
    { key: "awards", priority: 0.7, changeFrequency: "yearly" },
  ];

  // The team pages carry placeholder people until `TEAM_PLACEHOLDER` is
  // cleared, and a draft roster has no business being submitted for indexing.
  if (!TEAM_PLACEHOLDER) {
    core.push({ key: "team", priority: 0.7, changeFrequency: "yearly" });
  }

  const corePages = core.flatMap(({ key, priority, changeFrequency }) => {
    const languages = {
      "en-US": abs(routes[key].en),
      "es-US": abs(routes[key].es),
    };
    return [
      {
        url: abs(routes[key].en),
        lastModified: now,
        changeFrequency,
        priority,
        alternates: { languages },
      },
      {
        url: abs(routes[key].es),
        lastModified: now,
        changeFrequency,
        priority,
        alternates: { languages },
      },
    ];
  });

  const areaPages = content("en").practiceAreas.flatMap((area) => {
    const twin = getPracticeAreaByKey(area.key, "es");
    const languages = {
      "en-US": abs(areaPath(area.slug, "en")),
      "es-US": abs(areaPath(twin?.slug ?? area.slug, "es")),
    };
    return [
      {
        url: languages["en-US"],
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: { languages },
      },
      {
        url: languages["es-US"],
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: { languages },
      },
    ];
  });

  // One URL per person, both languages, sharing a slug.
  const teamPages = TEAM_PLACEHOLDER
    ? []
    : team.flatMap((person) => {
        const languages = {
          "en-US": abs(teamPath(person.id, "en")),
          "es-US": abs(teamPath(person.id, "es")),
        };
        return [
          {
            url: languages["en-US"],
            lastModified: now,
            changeFrequency: "yearly" as const,
            priority: 0.6,
            alternates: { languages },
          },
          {
            url: languages["es-US"],
            lastModified: now,
            changeFrequency: "yearly" as const,
            priority: 0.6,
            alternates: { languages },
          },
        ];
      });

  /**
   * Community events, both languages, each side pointing at the other's
   * localized slug. These stay in the sitemap after the event has happened:
   * the page becomes the firm's record of having run it, so there is nothing
   * to expire the way a closed job listing expires.
   */
  const eventPages = events.flatMap((event) => {
    const languages = {
      "en-US": abs(communityPath(event.slug.en, "en")),
      "es-US": abs(communityPath(event.slug.es, "es")),
    };
    return [
      {
        url: languages["en-US"],
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: { languages },
      },
      {
        url: languages["es-US"],
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: { languages },
      },
    ];
  });

  // English only and only while live — a listed job that has closed is a
  // stale page Google will flag, and a filled role's page is noindex anyway.
  const jobPages = liveJobs(now).map((job) => ({
    url: abs(jobPath(job.slug)),
    lastModified: new Date(job.datePosted),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...corePages, ...areaPages, ...teamPages, ...eventPages, ...jobPages];
}
