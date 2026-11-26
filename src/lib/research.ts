import fs from "fs";
import path from "path";
import { getAllResearch, getResearchBySlug } from "@/data/research";

export { getAllResearch, getResearchBySlug };

/**
 * Retrieves the raw Markdown content for a research article from content/research/[slug].md
 */
export function getResearchMarkdown(slug: string): string | null {
  const filePath = path.join(process.cwd(), "content", "research", `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  try {
    return fs.readFileSync(filePath, "utf8");
  } catch {
    return null;
  }
}
