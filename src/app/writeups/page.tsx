import { Suspense } from "react";
import { FileText } from "lucide-react";
import { WriteupLibrary } from "@/components/writeups/WriteupLibrary";
import walkthroughsData from "@/data/walkthroughs-index.json";
import { WalkthroughItem } from "@/types";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Write-ups & Walkthroughs — Amar P.",
  description:
    "Comprehensive, reproducible penetration testing write-ups, vulnerability analyses, and proof-of-concept exploits across INE, Pentest Garage, and TryHackMe by Amar P.",
  path: "/writeups",
});

const allWalkthroughs: WalkthroughItem[] = walkthroughsData as WalkthroughItem[];

export default function WriteupsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-10">
      {/* Header */}
      <div className="space-y-3 border-b border-[#262626] pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-[#34D399] uppercase tracking-wider">
          <FileText className="h-3.5 w-3.5" />
          <span>Technical Walkthrough Library</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
          Security Write-ups & Walkthroughs
        </h1>
        <p className="text-sm text-[#A3A3A3] max-w-3xl font-sans leading-relaxed">
          Comprehensive, reproducible vulnerability assessments, CTF challenge solutions, and machine compromises across INE eJPT labs, Pentest Garage tracks, and TryHackMe rooms. Each report includes verified terminal commands, MITRE ATT&amp;CK® mappings, CVSS v3.1 scoring, screenshot evidence, and defensive hardening recommendations.
        </p>
      </div>

      {/* Interactive Library */}
      <Suspense
        fallback={
          <div className="rounded-lg border border-[#303030] bg-[#171717] p-8 text-center font-mono text-xs text-[#A3A3A3]">
            Loading walkthrough library...
          </div>
        }
      >
        <WriteupLibrary walkthroughs={allWalkthroughs} />
      </Suspense>
    </div>
  );
}
