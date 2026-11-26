import { ResearchEntry } from "@/types";

/**
 * Security Research Journal - Centralized typed inventory.
 * Contains independent cybersecurity research, technical experiments,
 * vulnerability root-cause analysis, and protocol observations by Amar P.
 *
 * NOTE: Distinct from Walkthroughs (CTF solutions) and Knowledge Base (reference concepts).
 * In accordance with authentic portfolio standards, no fake research is fabricated.
 * Independent research articles published by Amar P. will be populated here.
 */
export const researchEntries: ResearchEntry[] = [];

export function getAllResearch(): ResearchEntry[] {
  return [...researchEntries].sort((a, b) => b.date.localeCompare(a.date));
}

export function getResearchBySlug(slug: string): ResearchEntry | undefined {
  return researchEntries.find((entry) => entry.slug === slug);
}

export function getAllResearchCategories(): string[] {
  const categories = new Set(researchEntries.map((e) => e.category));
  return Array.from(categories);
}
