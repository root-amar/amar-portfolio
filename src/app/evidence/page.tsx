import { Metadata } from "next";
import { allEvidence, getEvidenceStats } from "@/data/evidence";
import { EvidenceVaultView } from "@/components/evidence/EvidenceVaultView";
import { Shield } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Evidence Vault — Amar P.",
  description:
    "A verifiable cybersecurity evidence vault archiving technical artifacts, terminal outputs, port scans, and exploitation proof-of-concepts by Amar P.",
  path: "/evidence",
});

export default function EvidencePage() {
  const stats = getEvidenceStats();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-10">
      {/* Header */}
      <div className="space-y-3 border-b border-[#262626] pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-[#34D399] uppercase tracking-wider">
          <Shield className="h-3.5 w-3.5" />
          <span>Security Engagement Artifacts</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
          Evidence Vault
        </h1>
        <p className="text-sm text-[#A3A3A3] max-w-3xl font-sans leading-relaxed">
          A centralized, tamper-evident repository of {stats.total} verified technical artifacts, raw terminal captures, service enumeration scans, and exploit outputs collected across hands-on penetration testing labs and CTF challenges.
        </p>

        {/* Quick Summary Pill Bar */}
        <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs text-[#A3A3A3]">
          <div className="flex items-center gap-1.5 rounded bg-[#121212] px-3 py-1 border border-[#262626]">
            <span className="text-[#F5F5F5] font-semibold">{stats.total}</span>
            <span>Total Artifacts</span>
          </div>
          <div className="flex items-center gap-1.5 rounded bg-[#121212] px-3 py-1 border border-[#262626]">
            <span className="text-[#34D399] font-semibold">{stats.ineCount}</span>
            <span>INE</span>
          </div>
          <div className="flex items-center gap-1.5 rounded bg-[#121212] px-3 py-1 border border-[#262626]">
            <span className="text-[#F5F5F5] font-semibold">{stats.pentestGarageCount}</span>
            <span>Pentest Garage</span>
          </div>
          <div className="flex items-center gap-1.5 rounded bg-[#121212] px-3 py-1 border border-[#262626]">
            <span className="text-[#F5F5F5] font-semibold">{stats.tryhackmeCount}</span>
            <span>TryHackMe</span>
          </div>
          <div className="flex items-center gap-1.5 rounded bg-[#121212] px-3 py-1 border border-[#262626]">
            <span className="text-[#A3A3A3]">{stats.uniqueLabs}</span>
            <span>Labs Documented</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Evidence Vault Component */}
      <EvidenceVaultView evidence={allEvidence} />
    </div>
  );
}
