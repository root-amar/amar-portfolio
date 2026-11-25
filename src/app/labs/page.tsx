import { Suspense } from "react";
import { LabTracker } from "@/components/labs/LabTracker";
import { allLabs } from "@/data/labs";
import { Shield } from "lucide-react";

export const metadata = {
  title: "Lab Tracker — Amar P.",
  description: "Comprehensive tracker of completed cybersecurity labs, CTF challenges, and certification milestones.",
};

export default function LabsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-10">
      {/* Header */}
      <div className="space-y-3 border-b border-[#262626] pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-[#34D399] uppercase tracking-wider">
          <Shield className="h-3.5 w-3.5" />
          <span>Practical Evaluation Index</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
          Lab & Challenge Tracker
        </h1>
        <p className="text-sm text-[#A3A3A3] max-w-2xl font-sans leading-relaxed">
          A verifiable inventory of completed hands-on security laboratories across INE (eJPT v2 & eWPT), Pentest Garage, and TryHackMe. Filter by platform, category, or difficulty level.
        </p>

        {/* Quick Summary Pill Bar */}
        <div className="flex flex-wrap gap-4 pt-2 font-mono text-xs text-[#A3A3A3]">
          <div className="flex items-center gap-1.5 rounded bg-[#121212] px-3 py-1 border border-[#262626]">
            <span className="text-[#F5F5F5] font-semibold">{allLabs.length}</span>
            <span>Total Completed Labs</span>
          </div>
          <div className="flex items-center gap-1.5 rounded bg-[#121212] px-3 py-1 border border-[#262626]">
            <span className="text-[#34D399] font-semibold">78</span>
            <span>Flags Captured</span>
          </div>
          <div className="flex items-center gap-1.5 rounded bg-[#121212] px-3 py-1 border border-[#262626]">
            <span className="text-[#F5F5F5] font-semibold">2,050+</span>
            <span>CTF Points</span>
          </div>
        </div>
      </div>

      {/* Interactive Tracker Component wrapped in Suspense */}
      <Suspense fallback={<div className="font-mono text-xs text-[#A3A3A3]">Loading tracker data...</div>}>
        <LabTracker initialLabs={allLabs} />
      </Suspense>
    </div>
  );
}
