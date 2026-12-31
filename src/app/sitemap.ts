import type { MetadataRoute } from "next";

const SITE = "https://www.mowjmusicacademy.com";

const pages: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/piano-lessons", priority: 0.9 },
  { path: "/lessons/in-studio", priority: 0.9 },
  { path: "/lessons/online", priority: 0.8 },
  { path: "/contact", priority: 0.7 },
  { path: "/policies", priority: 0.4 },
  { path: "/privacy", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, priority }) => ({
    url: `${SITE}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
