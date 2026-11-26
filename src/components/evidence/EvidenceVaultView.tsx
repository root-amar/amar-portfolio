"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { EvidenceItem, EvidenceType } from "@/types";
import {
  Search,
  Filter,
  ArrowRight,
  ExternalLink,
  Shield,
  FileCode,
  Radio,
  Calendar,
} from "lucide-react";

interface EvidenceVaultViewProps {
  evidence: EvidenceItem[];
}

const PLATFORMS = [
  "All",
  "INE",
  "Pentest Garage",
  "TryHackMe",
  "Independent Research",
] as const;

export function EvidenceVaultView({ evidence }: EvidenceVaultViewProps) {
  const [search, setSearch] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("All");
  const [selectedType, setSelectedType] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"grouped" | "flat">("grouped");
  const [flatDisplayCount, setFlatDisplayCount] = useState(24);

  // Derive unique evidence types present
  const availableTypes: ("All" | EvidenceType)[] = [
    "All",
    "Screenshot",
    "Terminal Output",
    "Nmap Scan",
    "Enumeration",
    "Configuration",
    "PCAP",
  ];

  // Filtering
  const q = search.toLowerCase().trim();
  const filteredEvidence = evidence.filter((item) => {
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.platform.toLowerCase().includes(q) ||
      item.relatedLab.toLowerCase().includes(q) ||
      item.evidenceType.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q));

    const matchesPlatform =
      selectedPlatform === "All" ||
      item.platform.toLowerCase() === selectedPlatform.toLowerCase();

    const matchesType =
      selectedType === "All" ||
      item.evidenceType.toLowerCase() === selectedType.toLowerCase();

    return matchesSearch && matchesPlatform && matchesType;
  });

  const hasActiveFilters =
    search.trim() !== "" || selectedPlatform !== "All" || selectedType !== "All";

  const handleResetFilters = () => {
    setSearch("");
    setSelectedPlatform("All");
    setSelectedType("All");
    setFlatDisplayCount(24);
  };

  // Grouping by target lab
  const groupedByLab = filteredEvidence.reduce<Record<string, { labName: string; platform: string; slug: string; items: EvidenceItem[] }>>((acc, item) => {
    if (!acc[item.labSlug]) {
      acc[item.labSlug] = {
        labName: item.relatedLab,
        platform: item.platform,
        slug: item.labSlug,
        items: [],
      };
    }
    acc[item.labSlug].items.push(item);
    return acc;
  }, {});

  const labGroups = Object.values(groupedByLab);

  const getTypeBadgeStyle = (type: EvidenceType) => {
    switch (type) {
      case "Nmap Scan":
        return "border-emerald-500/30 text-emerald-400 bg-emerald-950/20";
      case "Enumeration":
        return "border-sky-500/30 text-sky-400 bg-sky-950/20";
      case "Terminal Output":
        return "border-amber-500/30 text-amber-400 bg-amber-950/20";
      case "Configuration":
        return "border-purple-500/30 text-purple-400 bg-purple-950/20";
      case "PCAP":
        return "border-rose-500/30 text-rose-400 bg-rose-950/20";
      default:
        return "border-[#262626] text-[#A3A3A3] bg-[#121212]";
    }
  };

  return (
    <div className="space-y-8">
      {/* Controls: Search, Filters & View Mode */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A3A3A3]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by artifact title, scan type, lab, or tag..."
            className="w-full rounded border border-[#262626] bg-[#121212] py-2 pl-9 pr-4 text-xs font-mono text-[#F5F5F5] placeholder-[#737373] focus:border-[#34D399] focus:outline-none"
          />
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          {/* Platform tabs */}
          <div className="flex rounded border border-[#262626] bg-[#121212] p-0.5">
            {PLATFORMS.map((p) => (
              <button
                key={p}
                onClick={() => setSelectedPlatform(p)}
                className={`px-3 py-1 rounded transition-colors ${
                  selectedPlatform.toLowerCase() === p.toLowerCase()
                    ? "bg-[#1f1f1f] text-[#34D399] font-medium"
                    : "text-[#A3A3A3] hover:text-[#F5F5F5]"
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Type dropdown */}
          <div className="flex items-center gap-1.5 rounded border border-[#262626] bg-[#121212] px-3 py-1 text-[#A3A3A3]">
            <Filter className="h-3 w-3" />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-transparent text-xs text-[#F5F5F5] focus:outline-none cursor-pointer"
            >
              {availableTypes.map((t) => (
                <option key={t} value={t} className="bg-[#121212] text-[#F5F5F5]">
                  Type: {t}
                </option>
              ))}
            </select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex rounded border border-[#262626] bg-[#121212] p-0.5">
            <button
              onClick={() => setViewMode("grouped")}
              title="Group by Target Lab"
              className={`px-2.5 py-1 rounded text-xs transition-colors ${
                viewMode === "grouped"
                  ? "bg-[#1f1f1f] text-[#34D399] font-medium"
                  : "text-[#A3A3A3] hover:text-[#F5F5F5]"
              }`}
            >
              By Lab
            </button>
            <button
              onClick={() => setViewMode("flat")}
              title="Flat Artifact Feed"
              className={`px-2.5 py-1 rounded text-xs transition-colors ${
                viewMode === "flat"
                  ? "bg-[#1f1f1f] text-[#34D399] font-medium"
                  : "text-[#A3A3A3] hover:text-[#F5F5F5]"
              }`}
            >
              Feed
            </button>
          </div>
        </div>
      </div>

      {/* Results Count & Reset Filter Indicator */}
      <div className="flex items-center justify-between text-xs font-mono text-[#A3A3A3]">
        <span>
          Showing {filteredEvidence.length} of {evidence.length} verified technical artifacts across {labGroups.length} security labs
        </span>
        {hasActiveFilters && (
          <button
            onClick={handleResetFilters}
            className="text-[#34D399] hover:underline"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Main Content: Grouped by Lab OR Flat Feed */}
      {filteredEvidence.length === 0 ? (
        /* Empty State */
        <div className="rounded-xl border border-[#262626] bg-[#121212]/30 p-12 text-center space-y-4">
          <Shield className="h-8 w-8 text-[#A3A3A3] mx-auto opacity-50" />
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-[#F5F5F5]">No matching evidence artifacts</h3>
            <p className="text-xs text-[#A3A3A3] max-w-md mx-auto">
              No technical captures match your query &quot;{search}&quot; or chosen platform/type filters.
            </p>
          </div>
          <button
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 rounded bg-[#1f1f1f] px-3 py-1.5 text-xs font-mono text-[#34D399] hover:bg-[#262626] transition-colors border border-[#262626]"
          >
            Clear Search & Reset Filters
          </button>
        </div>
      ) : viewMode === "grouped" ? (
        /* Grouped by Target Lab */
        <div className="space-y-12">
          {labGroups.map((group) => (
            <section
              key={group.slug}
              className="rounded-xl border border-[#262626] bg-[#121212]/30 p-6 space-y-6"
            >
              {/* Group Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#262626] pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="text-[#34D399] font-medium">{group.platform}</span>
                    <span className="text-[#525252]">·</span>
                    <span className="text-[#A3A3A3]">{group.items.length} Artifacts</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#F5F5F5] font-sans">
                    {group.labName}
                  </h3>
                </div>

                <Link
                  href={`/writeups/${group.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#34D399] hover:underline"
                >
                  <span>Open Full Walkthrough</span>
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </div>

              {/* Artifacts Grid for this lab */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.items.map((item) => (
                  <EvidenceCard key={item.id} item={item} getTypeBadgeStyle={getTypeBadgeStyle} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        /* Flat Grid Feed */
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEvidence.slice(0, flatDisplayCount).map((item) => (
              <EvidenceCard key={item.id} item={item} getTypeBadgeStyle={getTypeBadgeStyle} />
            ))}
          </div>

          {flatDisplayCount < filteredEvidence.length && (
            <div className="text-center pt-4">
              <button
                onClick={() => setFlatDisplayCount((prev) => prev + 24)}
                className="inline-flex items-center gap-2 rounded bg-[#181818] px-4 py-2 text-xs font-mono text-[#F5F5F5] hover:text-[#34D399] hover:bg-[#202020] transition-colors border border-[#262626]"
              >
                <span>Load More Artifacts ({filteredEvidence.length - flatDisplayCount} remaining)</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* PCAP Packet Archive Architecture Card */}
      <div className="rounded-xl border border-[#262626] bg-[#0c0c0c] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1f1f1f] pb-3">
          <div className="flex items-center gap-2 text-xs font-mono text-[#34D399]">
            <Radio className="h-4 w-4" />
            <span className="uppercase tracking-wider font-semibold">PCAP Packet Capture Archive</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded bg-[#181818] px-2.5 py-0.5 text-[11px] font-mono text-[#A3A3A3] border border-[#262626]">
            <span>Architecture Staged (0 Live PCAPs indexed)</span>
          </span>
        </div>
        <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
          The Evidence Vault metadata model supports raw packet capture (.pcap) analysis, frame sequence dissection, and protocol inspection. Network telemetry recorded from isolated lab networks (such as Kerberos AS-REQ pre-auth traces and SMB negotiation) is cataloged for future interactive ingestion.
        </p>
      </div>
    </div>
  );
}

function EvidenceCard({
  item,
  getTypeBadgeStyle,
}: {
  item: EvidenceItem;
  getTypeBadgeStyle: (type: EvidenceType) => string;
}) {
  return (
    <div className="group rounded-lg border border-[#262626] bg-[#121212] overflow-hidden flex flex-col justify-between hover:border-[#34D399]/40 transition-colors">
      {/* Thumbnail Area */}
      <Link href={`/evidence/${item.id}`} className="block relative aspect-video w-full bg-[#090909] border-b border-[#262626] overflow-hidden">
        {item.isTextArtifact ? (
          <div className="h-full w-full p-4 flex flex-col justify-between font-mono text-[10px] text-[#A3A3A3] bg-[#0a0a0a]">
            <div className="flex items-center justify-between text-[#34D399]">
              <div className="flex items-center gap-1">
                <FileCode className="h-3.5 w-3.5" />
                <span>TERMINAL LOG</span>
              </div>
              <span>.txt</span>
            </div>
            <p className="line-clamp-4 text-[#737373] text-[9px]">
              {item.rawContent || "Hydra password cracking execution output..."}
            </p>
            <span className="text-[10px] text-[#34D399]">Click to view raw log &rarr;</span>
          </div>
        ) : (
          <Image
            src={item.filePath}
            alt={item.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 350px"
            className="object-contain p-1 group-hover:scale-[1.02] transition-transform duration-200"
            loading="lazy"
          />
        )}
      </Link>

      {/* Card Content */}
      <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
            <span className={`px-1.5 py-0.5 rounded border ${getTypeBadgeStyle(item.evidenceType)}`}>
              {item.evidenceType}
            </span>
            <span className="text-[#737373]">{item.platform}</span>
            {item.date && (
              <span className="text-[#525252] inline-flex items-center gap-1">
                <Calendar className="h-2.5 w-2.5" />
                {item.date}
              </span>
            )}
          </div>

          {/* Title */}
          <Link href={`/evidence/${item.id}`} className="block group-hover:text-[#34D399] transition-colors">
            <h4 className="text-xs font-semibold text-[#F5F5F5] font-sans line-clamp-2 leading-snug">
              {item.title}
            </h4>
          </Link>

          <p className="text-[11px] text-[#737373] font-sans line-clamp-1">
            {item.relatedLab}
          </p>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-[#1f1f1f] text-[11px] font-mono">
          <Link
            href={`/evidence/${item.id}`}
            className="inline-flex items-center gap-1 text-[#34D399] hover:underline"
          >
            <span>Inspect</span>
            <ArrowRight className="h-3 w-3" />
          </Link>

          {item.relatedWalkthroughUrl && (
            <Link
              href={item.relatedWalkthroughUrl}
              className="text-[#737373] hover:text-[#F5F5F5] transition-colors"
            >
              Lab Walkthrough
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
