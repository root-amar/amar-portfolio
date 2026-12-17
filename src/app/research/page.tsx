import { Metadata } from "next";
import { getAllResearch } from "@/data/research";
import { ResearchJournalView } from "@/components/research/ResearchJournalView";
import { FlaskConical } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Security Research Journal — Amar P.",
  description:
    "An independent laboratory notebook documenting practical security experiments, protocol investigations, exploit development observations, and reverse engineering notes by Amar P.",
  path: "/research",
});

export default function ResearchPage() {
  const entries = getAllResearch();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-10">
      {/* Header */}
      <div className="space-y-3 border-b border-[#262626] pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-[#34D399] uppercase tracking-wider">
          <FlaskConical className="h-3.5 w-3.5" />
          <span>Security Research &amp; Investigation Log</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
          Security Research Journal
        </h1>
        <p className="text-sm text-[#A3A3A3] max-w-3xl font-sans leading-relaxed">
          An empirical laboratory notebook capturing independent security research, vulnerability root-cause analysis, exploit primitive testing, and defensive telemetry observations. Distinct from CTF challenge walkthroughs and conceptual reference runbooks.
        </p>

        {/* Quick Scope Indicators */}
        <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs text-[#A3A3A3]">
          <div className="flex items-center gap-1.5 rounded bg-[#121212] px-3 py-1 border border-[#262626]">
            <span className="text-[#F5F5F5] font-semibold">{entries.length}</span>
            <span>Published Investigations</span>
          </div>
          <div className="flex items-center gap-1.5 rounded bg-[#121212] px-3 py-1 border border-[#262626]">
            <span className="h-2 w-2 rounded-full bg-[#34D399]" />
            <span className="text-[#34D399] font-medium">Independent Practice</span>
          </div>
        </div>
      </div>

      {/* Main Journal View */}
      <ResearchJournalView entries={entries} />
    </div>
  );
}
