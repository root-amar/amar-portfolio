import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import walkthroughsData from "@/data/walkthroughs-index.json";
import { getAllResearch } from "@/data/research";
import { ecpptRooms } from "@/data/projects/ine-ecppt";
import { getAllEvidence } from "@/lib/evidence";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" },
    { path: "/writeups", priority: 0.9, changeFrequency: "weekly" },
    { path: "/labs", priority: 0.85, changeFrequency: "weekly" },
    { path: "/knowledge", priority: 0.85, changeFrequency: "monthly" },
    { path: "/research", priority: 0.85, changeFrequency: "weekly" },
    { path: "/evidence", priority: 0.75, changeFrequency: "weekly" },
    { path: "/activity", priority: 0.7, changeFrequency: "weekly" },
    { path: "/projects/attack-path-visualizer", priority: 0.9, changeFrequency: "monthly" },
    { path: "/projects/ine", priority: 0.9, changeFrequency: "weekly" },
    { path: "/projects/ine-ejpt", priority: 0.85, changeFrequency: "monthly" },
    { path: "/projects/ine-ewpt", priority: 0.85, changeFrequency: "weekly" },
    { path: "/projects/ine-ecppt", priority: 0.85, changeFrequency: "weekly" },
    { path: "/projects/ine/ecppt", priority: 0.75, changeFrequency: "weekly" },
    { path: "/projects/pentest-garage", priority: 0.85, changeFrequency: "monthly" },
    { path: "/projects/tryhackme", priority: 0.85, changeFrequency: "weekly" },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: route.path === "/" ? SITE_URL : `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const writeupEntries: MetadataRoute.Sitemap = walkthroughsData.map((w) => ({
    url: `${SITE_URL}/writeups/${w.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const researchEntries: MetadataRoute.Sitemap = getAllResearch().map((r) => ({
    url: `${SITE_URL}/research/${r.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const ecpptRoomEntries: MetadataRoute.Sitemap = ecpptRooms.map((room) => ({
    url: `${SITE_URL}/projects/ine/ecppt/${room.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  const evidenceEntries: MetadataRoute.Sitemap = getAllEvidence().map((ev) => ({
    url: `${SITE_URL}/evidence/${ev.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [
    ...staticEntries,
    ...writeupEntries,
    ...researchEntries,
    ...ecpptRoomEntries,
    ...evidenceEntries,
  ];
}
