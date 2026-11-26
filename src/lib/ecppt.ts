import fs from "fs";
import path from "path";

const ECPPT_CONTENT_DIR = path.join(process.cwd(), "content", "ecppt");

/**
 * Reads an optional Markdown walkthrough/study file for an eCPPT room.
 * Returns null if the room has no standalone markdown file yet.
 */
export function getECPPTRoomMarkdown(markdownFile?: string): string | null {
  if (!markdownFile) return null;

  const safeName = path.basename(markdownFile);
  const fullPath = path.join(ECPPT_CONTENT_DIR, safeName);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  return fs.readFileSync(fullPath, "utf8");
}
