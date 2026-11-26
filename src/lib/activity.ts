import {
  LabActivity,
  ActivityType,
  ActivityPlatform,
} from "@/types";
import { allLabs } from "@/data/labs";
import walkthroughsData from "@/data/walkthroughs-index.json";
import { allEvidence } from "@/data/evidence";
import { getAllResearch } from "@/data/research";
import { ecpptRooms } from "@/data/projects/ine-ecppt";

export interface ActivityFilterOptions {
  platform?: string;
  type?: string;
  query?: string;
}

/**
 * Normalizes various raw date strings into standard YYYY-MM-DD or YYYY-MM format.
 * Strictly preserves authentic dates without inventing days or time components.
 */
export function normalizeDate(d?: string | null): string | null {
  if (!d) return null;
  const s = String(d).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  if (/^\d{4}-\d{2}$/.test(s)) return s;

  // Format: "14 October 2026" or "01 October 2026"
  const match = s.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (match) {
    const day = match[1].padStart(2, "0");
    const months: Record<string, string> = {
      january: "01",
      february: "02",
      march: "03",
      april: "04",
      may: "05",
      june: "06",
      july: "07",
      august: "08",
      september: "09",
      october: "10",
      november: "11",
      december: "12",
    };
    const m = months[match[2].toLowerCase()];
    if (m) return `${match[3]}-${m}-${day}`;
  }
  return s;
}

/**
 * Human-readable display format for an activity date.
 * E.g. "2026-11-26" -> "Nov 26, 2026", "2026-10" -> "Oct 2026".
 */
export function formatActivityDate(d?: string | null): string {
  if (!d) return "Undated";
  const norm = normalizeDate(d);
  if (!norm) return d;

  const parts = norm.split("-");
  const year = parts[0];
  const monthIdx = parseInt(parts[1], 10) - 1;
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const month = monthNames[monthIdx] || parts[1];

  // If day is present (YYYY-MM-DD)
  if (parts.length === 3 && !d.match(/^\d{4}-\d{2}$/)) {
    const day = parseInt(parts[2], 10);
    return `${month} ${day}, ${year}`;
  }
  return `${month} ${year}`;
}

/**
 * Centralized Activity Aggregator.
 * Automatically derives all verifiable activities from:
 * 1. Walkthroughs index (walkthrough_published)
 * 2. Labs & CTF challenges (lab_completed / challenge_completed)
 * 3. Evidence Vault captures (evidence_added)
 * 4. Independent Research Journal (research_published)
 * 5. Learning Track updates (track_updated)
 *
 * Never fabricates synthetic activities or uses current dates as replacements.
 */
export function getAllActivities(): LabActivity[] {
  const activities: LabActivity[] = [];

  // Map walkthrough slugs for cross-referencing precise dates
  const wtMap = new Map<string, (typeof walkthroughsData)[0]>();
  walkthroughsData.forEach((w) => {
    wtMap.set(w.slug, w);
  });

  // 1. Walkthrough Publications
  walkthroughsData.forEach((w) => {
    const normDate = normalizeDate(w.date);
    const platform = (w.platform || "INE") as ActivityPlatform;

    let projectUrl = "/projects/ine-ejpt";
    if (platform === "INE") {
      if (
        w.slug.includes("ewpt") ||
        w.slug.includes("web-fingerprinting") ||
        w.slug.includes("introduction-to-web")
      ) {
        projectUrl = "/projects/ine-ewpt";
      }
    } else if (platform === "TryHackMe") {
      projectUrl = "/projects/tryhackme";
    } else if (platform === "Pentest Garage") {
      projectUrl = "/projects/pentest-garage";
    }

    activities.push({
      id: `act-wt-${w.slug}`,
      title: w.title,
      description: w.summary
        ? w.summary.length > 140
          ? `${w.summary.slice(0, 140)}...`
          : w.summary
        : "Detailed technical offensive security walkthrough and proof-of-concept.",
      platform,
      type: "walkthrough_published",
      date: normDate,
      displayDate: formatActivityDate(w.date),
      projectUrl,
      actionUrl: `/writeups/${w.slug}`,
      actionLabel: "Read Walkthrough",
      metadata: {
        difficulty: w.difficulty,
        flagsOrPoints: w.flagsCaptured,
        category: w.category,
      },
    });
  });

  // 2. Completed Labs & CTF Challenges
  allLabs.forEach((lab) => {
    const matchedWt = lab.writeupSlug ? wtMap.get(lab.writeupSlug) : undefined;
    const dateToUse = matchedWt?.date || lab.date;
    const normDate = normalizeDate(dateToUse);
    const platform = lab.platform as ActivityPlatform;
    const isPG = platform === "Pentest Garage";

    let projectUrl = "/projects/ine-ejpt";
    if (platform === "INE") {
      if (lab.id.startsWith("ine-ewpt")) {
        projectUrl = "/projects/ine-ewpt";
      }
    } else if (platform === "TryHackMe") {
      projectUrl = "/projects/tryhackme";
    } else if (isPG) {
      projectUrl = "/projects/pentest-garage";
    }

    const type: ActivityType = isPG ? "challenge_completed" : "lab_completed";

    activities.push({
      id: `act-lab-${lab.id}`,
      title: isPG
        ? `${lab.name} — Challenge Solved`
        : `${lab.name} — Laboratory Completed`,
      description: isPG
        ? `Solved challenge in ${lab.trackOrCategory} for ${lab.flagsOrPoints}. Applied ${lab.techniques.slice(0, 3).join(", ")}.`
        : `Completed hands-on assessment lab capturing ${lab.flagsOrPoints} across ${lab.techniques.slice(0, 3).join(", ")}.`,
      platform,
      type,
      date: normDate,
      displayDate: formatActivityDate(dateToUse),
      projectUrl,
      actionUrl: lab.writeupSlug ? `/writeups/${lab.writeupSlug}` : projectUrl,
      actionLabel: lab.writeupSlug ? "View Walkthrough" : "View Project",
      metadata: {
        difficulty: lab.difficulty,
        flagsOrPoints: lab.flagsOrPoints,
        category: lab.trackOrCategory,
      },
    });
  });

  // 3. Evidence Vault Artifacts (Grouped by lab and date to prevent milestone fragmentation)
  const evidenceGroups = new Map<
    string,
    {
      labSlug: string;
      relatedLab: string;
      platform: ActivityPlatform;
      date: string;
      count: number;
    }
  >();

  allEvidence.forEach((ev) => {
    if (!ev.date) return;
    const norm = normalizeDate(ev.date) || ev.date;
    const key = `${ev.labSlug}|${norm}`;
    if (!evidenceGroups.has(key)) {
      evidenceGroups.set(key, {
        labSlug: ev.labSlug,
        relatedLab: ev.relatedLab,
        platform: (ev.platform || "INE") as ActivityPlatform,
        date: norm,
        count: 0,
      });
    }
    evidenceGroups.get(key)!.count++;
  });

  evidenceGroups.forEach((grp) => {
    let projectUrl = "/projects/ine-ejpt";
    if (grp.platform === "INE") {
      if (
        grp.labSlug.includes("ewpt") ||
        grp.labSlug.includes("web-fingerprinting") ||
        grp.labSlug.includes("introduction-to-web")
      ) {
        projectUrl = "/projects/ine-ewpt";
      }
    } else if (grp.platform === "TryHackMe") {
      projectUrl = "/projects/tryhackme";
    } else if (grp.platform === "Pentest Garage") {
      projectUrl = "/projects/pentest-garage";
    }

    activities.push({
      id: `act-ev-${grp.labSlug}-${grp.date}`,
      title: `${grp.relatedLab} — Terminal Evidence Indexed`,
      description: `Documented and indexed ${grp.count} verified terminal execution captures and proof-of-concept artifacts in the Evidence Vault.`,
      platform: grp.platform,
      type: "evidence_added",
      date: grp.date,
      displayDate: formatActivityDate(grp.date),
      projectUrl,
      actionUrl: `/evidence?search=${encodeURIComponent(grp.labSlug)}`,
      actionLabel: `Inspect ${grp.count} Artifacts`,
      metadata: {
        artifactsCount: grp.count,
        category: "Evidence Vault",
      },
    });
  });

  // 4. Independent Research Journal Publications
  const research = getAllResearch();
  research.forEach((r) => {
    if (!r.date) return;
    const normDate = normalizeDate(r.date);
    activities.push({
      id: `act-res-${r.slug}`,
      title: r.title,
      description: r.description,
      platform: "Independent Research",
      type: "research_published",
      date: normDate,
      displayDate: formatActivityDate(r.date),
      projectUrl: "/research",
      actionUrl: `/research/${r.slug}`,
      actionLabel: "Read Investigation",
      metadata: {
        category: r.category,
      },
    });
  });

  // 5. Learning Track Updates (Strictly when genuine record exists)
  ecpptRooms.forEach((room) => {
    const dateStr = room.completedAt || room.updatedAt;
    if (!dateStr || room.status === "Planned") return;
    const normDate = normalizeDate(dateStr);
    activities.push({
      id: `act-trk-ecppt-${room.slug}`,
      title: `eCPPT Module ${room.moduleNumber}: ${room.title}`,
      description: room.description,
      platform: "INE",
      type: "track_updated",
      date: normDate,
      displayDate: formatActivityDate(dateStr),
      projectUrl: "/projects/ine/ecppt",
      actionUrl: `/projects/ine/ecppt/${room.slug}`,
      actionLabel: "Inspect Room",
      metadata: {
        difficulty: room.difficulty,
        category: `Module ${room.moduleNumber}`,
      },
    });
  });

  // Strict chronological sorting: dated activities first (newest to oldest), then undated
  const dated = activities.filter((a) => a.date !== null);
  const undated = activities.filter((a) => a.date === null);

  dated.sort((a, b) => {
    const dateA = a.date || "";
    const dateB = b.date || "";
    const cmp = dateB.localeCompare(dateA);
    if (cmp !== 0) return cmp;
    // Tie-breaker: Walkthroughs first, then Labs, then Evidence
    const priority: Record<ActivityType, number> = {
      research_published: 1,
      walkthrough_published: 2,
      lab_completed: 3,
      challenge_completed: 4,
      evidence_added: 5,
      track_updated: 6,
    };
    return (priority[a.type] || 99) - (priority[b.type] || 99);
  });

  return [...dated, ...undated];
}

/**
 * Returns top recent activities for compact homepage display.
 */
export function getRecentActivities(limit: number = 6): LabActivity[] {
  const all = getAllActivities();
  // Filter for dated items only on the homepage to preserve chronological authenticity
  return all.filter((a) => a.date !== null).slice(0, limit);
}

/**
 * Filter activities by query, platform, and type.
 */
export function filterActivities(
  activities: LabActivity[],
  options: ActivityFilterOptions
): LabActivity[] {
  return activities.filter((act) => {
    if (
      options.platform &&
      options.platform !== "All" &&
      act.platform !== options.platform
    ) {
      return false;
    }

    if (options.type && options.type !== "All" && act.type !== options.type) {
      return false;
    }

    if (options.query && options.query.trim() !== "") {
      const q = options.query.toLowerCase().trim();
      const matchTitle = act.title.toLowerCase().includes(q);
      const matchDesc = act.description.toLowerCase().includes(q);
      const matchCat = act.metadata?.category?.toLowerCase().includes(q);
      const matchPlatform = act.platform.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchCat && !matchPlatform) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Aggregates quantitative statistics across activities.
 */
export function getActivityStats() {
  const all = getAllActivities();
  const walkthroughsCount = all.filter(
    (a) => a.type === "walkthrough_published"
  ).length;
  const labsCount = all.filter(
    (a) => a.type === "lab_completed" || a.type === "challenge_completed"
  ).length;
  const evidenceCount = all.filter((a) => a.type === "evidence_added").length;
  const researchCount = all.filter(
    (a) => a.type === "research_published"
  ).length;
  const undatedCount = all.filter((a) => a.date === null).length;

  return {
    total: all.length,
    walkthroughsCount,
    labsCount,
    evidenceCount,
    researchCount,
    undatedCount,
  };
}

export const ACTIVITY_PLATFORMS = [
  "All",
  "INE",
  "TryHackMe",
  "Pentest Garage",
  "Independent Research",
] as const;

export const ACTIVITY_TYPES = [
  { label: "All Activities", value: "All" },
  { label: "Walkthroughs Published", value: "walkthrough_published" },
  { label: "Labs Completed", value: "lab_completed" },
  { label: "Challenges Solved", value: "challenge_completed" },
  { label: "Evidence Indexed", value: "evidence_added" },
  { label: "Research Published", value: "research_published" },
] as const;
