import type { MetadataRoute } from "next";
import { articles } from "./articles/articles";
import sessions from "./_data/sessions.json";

export const dynamic = "force-static";

/* Fixed "last modified" dates, so search engines can trust them: a date that
   changes on every build tells them nothing. Bump a page's date when its
   content changes in a way worth re-crawling, not for every tweak.
   (The deploy checks out one commit, so these can't come from git history.) */
const UPDATED = {
  home: "2026-12-14",
  volunteers: "2026-11-04",
  villages: "2026-12-14",
  feedback: "2026-11-19",
  schedule2026: "2026-12-17",
  /** the 2026 session pages: an archive now, so this only moves if sessions.json does */
  sessions: "2026-11-19",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://nidevconf.com";

  return [
    {
      url: baseUrl,
      lastModified: new Date(UPDATED.home),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/volunteers`,
      lastModified: new Date(UPDATED.volunteers),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/villages`,
      lastModified: new Date(UPDATED.villages),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/archive/2026-schedule`,
      lastModified: new Date(UPDATED.schedule2026),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/feedback`,
      lastModified: new Date(UPDATED.feedback),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: new Date(articles[0].date),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...articles.map((a) => ({
      url: `${baseUrl}/articles/${a.slug}`,
      lastModified: new Date(a.date),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    ...sessions.map((s) => ({
      url: `${baseUrl}/sessions/${s.slug}`,
      lastModified: new Date(UPDATED.sessions),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
