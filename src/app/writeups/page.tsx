import Link from "next/link";
import { writeups } from "@/data/writeups";
import { FileText, ArrowRight, Shield } from "lucide-react";

export const metadata = {
  title: "Write-ups & Walkthroughs — Amar P.",
  description: "Technical penetration testing write-ups, vulnerability analyses, and proof-of-concept exploits by Amar P.",
};

export default function WriteupsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-10">
      {/* Header */}
      <div className="space-y-3 border-b border-[#303030] pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-[#34D399] uppercase tracking-wider">
          <FileText className="h-3.5 w-3.5" />
          <span>Technical Walkthroughs</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
          Security Write-ups & Walkthroughs
        </h1>
        <p className="text-sm text-[#A3A3A3] max-w-2xl font-sans leading-relaxed">
          Comprehensive, reproducible vulnerability assessments and CTF machine compromises. Each report features full terminal commands, MITRE ATT&CK® mappings, CVSS v3.1 scoring, and defensive hardening guidance.
        </p>
      </div>

      {/* Write-ups List */}
      <div className="space-y-6">
        {writeups.map((w) => (
          <article
            key={w.slug}
            className="group rounded-lg border border-[#303030] bg-[#171717] p-6 sm:p-8 space-y-5 hover:border-[#34D399]/40 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#303030] pb-4 font-mono text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[#34D399] font-medium">{w.platform}</span>
                <span className="text-[#303030]">/</span>
                <span className="text-[#A3A3A3]">{w.category}</span>
                <span className="text-[#303030]">/</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] border ${
                    w.difficulty === "Easy"
                      ? "border-emerald-500/30 text-emerald-400"
                      : w.difficulty === "Medium"
                      ? "border-amber-500/30 text-amber-400"
                      : "border-rose-500/30 text-rose-400"
                  }`}
                >
                  {w.difficulty}
                </span>
              </div>

              <div className="flex items-center gap-3 text-[11px] text-[#A3A3A3]">
                <span>Date: {w.date}</span>
                <span>•</span>
                <span className="text-[#F5F5F5]">{w.flagsCaptured}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-bold text-[#F5F5F5]">
                <Link
                  href={`/writeups/${w.slug}`}
                  className="group-hover:text-[#34D399] transition-colors"
                >
                  {w.title}
                </Link>
              </h2>
              <p className="text-xs font-mono text-[#A3A3A3]">
                {w.subtitle}
              </p>
            </div>

            <p className="text-sm text-[#A3A3A3] font-sans leading-relaxed">
              {w.summary}
            </p>

            {/* Framework badging */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 font-mono text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded bg-[#202020] px-2.5 py-1 border border-[#303030] text-[11px] text-[#A3A3A3]">
                  <Shield className="h-3 w-3 text-[#34D399]" />
                  <span>CVSS {w.cvss.score} ({w.cvss.severity})</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded bg-[#202020] px-2.5 py-1 border border-[#303030] text-[11px] text-[#A3A3A3]">
                  <span>{w.mitreAttack.length} MITRE ATT&CK® Techniques</span>
                </span>
              </div>

              <Link
                href={`/writeups/${w.slug}`}
                className="inline-flex items-center gap-1.5 text-xs text-[#34D399] font-medium hover:underline"
              >
                <span>Read Full Walkthrough</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
