"use client";

import { useState } from "react";
import Link from "next/link";
import { ResearchEntry, ResearchStatus } from "@/types";
import {
  Search,
  Filter,
  ArrowRight,
  Terminal,
  FlaskConical,
  Cpu,
  Lock,
} from "lucide-react";

interface ResearchJournalViewProps {
  entries: ResearchEntry[];
}

const STATUSES: ("All" | ResearchStatus)[] = ["All", "Ongoing", "Completed", "Archived"];

export function ResearchJournalView({ entries }: ResearchJournalViewProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  // Derive unique categories from existing entries
  const categories = ["All", ...Array.from(new Set(entries.map((e) => e.category)))];

  // Filter entries dynamically
  const q = search.toLowerCase().trim();
  const filteredEntries = entries.filter((entry) => {
    const matchesSearch =
      !q ||
      entry.title.toLowerCase().includes(q) ||
      entry.description.toLowerCase().includes(q) ||
      entry.category.toLowerCase().includes(q) ||
      entry.tools.some((t) => t.toLowerCase().includes(q)) ||
      entry.tags.some((t) => t.toLowerCase().includes(q)) ||
      (entry.objective && entry.objective.toLowerCase().includes(q)) ||
      (entry.findingsSummary && entry.findingsSummary.toLowerCase().includes(q));

    const matchesCategory =
      selectedCategory === "All" || entry.category.toLowerCase() === selectedCategory.toLowerCase();

    const matchesStatus =
      selectedStatus === "All" || entry.status.toLowerCase() === selectedStatus.toLowerCase();

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const hasActiveFilters = search.trim() !== "" || selectedCategory !== "All" || selectedStatus !== "All";

  const handleResetFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSelectedStatus("All");
  };

  const getStatusBadge = (status: ResearchStatus) => {
    switch (status) {
      case "Ongoing":
        return "border-sky-500/30 text-sky-400 bg-sky-950/20";
      case "Completed":
        return "border-emerald-500/30 text-emerald-400 bg-emerald-950/20";
      case "Archived":
        return "border-neutral-500/30 text-neutral-400 bg-neutral-900/40";
      default:
        return "border-[#262626] text-[#A3A3A3] bg-[#121212]";
    }
  };

  return (
    <div className="space-y-8">
      {/* Search and Filters Controls */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        {/* Search input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A3A3A3]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by topic, vulnerability, tool, or keyword..."
            className="w-full rounded border border-[#262626] bg-[#121212] py-2 pl-9 pr-4 text-xs font-mono text-[#F5F5F5] placeholder-[#737373] focus:border-[#34D399] focus:outline-none"
          />
        </div>

        {/* Filter controls */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          {/* Status filter tabs */}
          <div className="flex rounded border border-[#262626] bg-[#121212] p-0.5">
            {STATUSES.map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-3 py-1 rounded transition-colors ${
                  selectedStatus.toLowerCase() === status.toLowerCase()
                    ? "bg-[#1f1f1f] text-[#34D399] font-medium"
                    : "text-[#A3A3A3] hover:text-[#F5F5F5]"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Category filter dropdown */}
          {categories.length > 1 && (
            <div className="flex items-center gap-1.5 rounded border border-[#262626] bg-[#121212] px-3 py-1 text-[#A3A3A3]">
              <Filter className="h-3 w-3" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-transparent text-xs text-[#F5F5F5] focus:outline-none cursor-pointer"
              >
                {categories.map((c) => (
                  <option key={c} value={c} className="bg-[#121212] text-[#F5F5F5]">
                    Category: {c}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Results Count & Reset Filter Indicator */}
      {entries.length > 0 && (
        <div className="flex items-center justify-between text-xs font-mono text-[#A3A3A3]">
          <span>
            Showing {filteredEntries.length} of {entries.length} research entries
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
      )}

      {/* Entries List or Authentic Empty State */}
      {filteredEntries.length > 0 ? (
        <div className="space-y-6">
          {filteredEntries.map((entry) => (
            <article
              key={entry.slug}
              className="group rounded-xl border border-[#262626] bg-[#121212]/50 hover:bg-[#121212] p-6 space-y-4 transition-all duration-200 hover:border-[#34D399]/40"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1f1f1f] pb-3 text-xs font-mono">
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${getStatusBadge(entry.status)}`}>
                    {entry.status}
                  </span>
                  <span className="text-[#34D399]">{entry.category}</span>
                </div>
                <time className="text-[#737373]">{entry.date}</time>
              </div>

              <div className="space-y-2">
                <Link href={`/research/${entry.slug}`} className="block group-hover:text-[#34D399] transition-colors">
                  <h3 className="text-xl font-bold tracking-tight text-[#F5F5F5] font-sans">
                    {entry.title}
                  </h3>
                </Link>
                <p className="text-sm text-[#A3A3A3] leading-relaxed font-sans">
                  {entry.description}
                </p>
              </div>

              {/* Tools & Tags */}
              <div className="flex flex-wrap items-center gap-2 pt-2 text-xs font-mono">
                {entry.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded bg-[#1a1a1a] px-2 py-0.5 text-[11px] text-[#F5F5F5] border border-[#262626]"
                  >
                    {tool}
                  </span>
                ))}
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-[#090909] px-2 py-0.5 text-[10px] text-[#737373] border border-[#1f1f1f]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex justify-end">
                <Link
                  href={`/research/${entry.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#34D399] hover:underline"
                >
                  <span>Open Full Investigation</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : hasActiveFilters ? (
        /* Filtered Empty State */
        <div className="rounded-xl border border-[#262626] bg-[#121212]/30 p-12 text-center space-y-4">
          <FlaskConical className="h-8 w-8 text-[#A3A3A3] mx-auto opacity-50" />
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-[#F5F5F5]">No matching research entries</h3>
            <p className="text-xs text-[#A3A3A3] max-w-md mx-auto">
              No investigations match your active query &quot;{search}&quot; or chosen status/category filters.
            </p>
          </div>
          <button
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 rounded bg-[#1f1f1f] px-3 py-1.5 text-xs font-mono text-[#34D399] hover:bg-[#262626] transition-colors border border-[#262626]"
          >
            Clear Search & Reset Filters
          </button>
        </div>
      ) : (
        /* Authentic Initial Journal Empty State (Editorial Researcher Workspace) */
        <div className="space-y-8">
          <div className="rounded-xl border border-[#262626] bg-[#121212]/40 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#262626] pb-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#34D399]">
                <FlaskConical className="h-4 w-4" />
                <span className="uppercase tracking-wider">Independent Security Investigations</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded bg-[#181818] px-2.5 py-1 text-[11px] font-mono text-[#A3A3A3] border border-[#262626]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Laboratory Environment Active</span>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F5F5F5]">
                Empirical Investigations &amp; Exploit Analysis
              </h2>
              <p className="text-sm text-[#A3A3A3] leading-relaxed font-sans max-w-3xl">
                This journal is dedicated to independent cybersecurity research, technical experiments, vulnerability root-cause analysis, and protocol observations. Distinct from prescriptive CTF walkthroughs and foundational checklists, entries here document empirical test procedures, unexpected system responses, and novel offensive observations.
              </p>
              <p className="text-xs text-[#737373] leading-relaxed font-mono max-w-3xl">
                Active investigations in Linux kernel privilege boundaries, offensive LLM guardrail subversion, and protocol-level authentication bypasses are currently under documentation. Articles will be published upon complete verification.
              </p>
            </div>

            {/* Research Framework & Methodology Standards */}
            <div className="space-y-3 pt-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#A3A3A3] block">
                Research Methodology &amp; Documentation Pillars
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-lg border border-[#262626] bg-[#0c0c0c] p-4 space-y-2">
                  <div className="flex items-center gap-2 text-[#34D399] text-xs font-mono">
                    <FlaskConical className="h-3.5 w-3.5" />
                    <span className="font-semibold">Controlled Labs</span>
                  </div>
                  <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
                    Reproducible virtual and isolated network topologies with exact service versions and OS kernels.
                  </p>
                </div>

                <div className="rounded-lg border border-[#262626] bg-[#0c0c0c] p-4 space-y-2">
                  <div className="flex items-center gap-2 text-[#34D399] text-xs font-mono">
                    <Cpu className="h-3.5 w-3.5" />
                    <span className="font-semibold">Root-Cause Analysis</span>
                  </div>
                  <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
                    Tracing flaws down to memory states, input deserialization bugs, and kernel execution flows.
                  </p>
                </div>

                <div className="rounded-lg border border-[#262626] bg-[#0c0c0c] p-4 space-y-2">
                  <div className="flex items-center gap-2 text-[#34D399] text-xs font-mono">
                    <Terminal className="h-3.5 w-3.5" />
                    <span className="font-semibold">Raw Telemetry</span>
                  </div>
                  <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
                    Full verification with packet captures, auditd streams, system crash dumps, and exact syntax.
                  </p>
                </div>

                <div className="rounded-lg border border-[#262626] bg-[#0c0c0c] p-4 space-y-2">
                  <div className="flex items-center gap-2 text-[#34D399] text-xs font-mono">
                    <Lock className="h-3.5 w-3.5" />
                    <span className="font-semibold">Defensive Telemetry</span>
                  </div>
                  <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
                    Deriving concrete detection indicators (Sigma, YARA, audit rules) to reinforce defensive engineering.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Cross-Reference Links to existing verifiable work */}
          <div className="rounded-xl border border-[#262626] bg-[#121212]/20 p-6 space-y-4">
            <span className="text-xs font-mono text-[#A3A3A3] uppercase tracking-wider block">
              Explore Active Verifiable Practice &amp; Knowledge
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                href="/labs"
                className="group flex flex-col justify-between rounded-lg border border-[#262626] bg-[#0c0c0c] p-4 hover:border-[#34D399]/40 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[#F5F5F5] text-xs font-semibold">
                    <span>Lab Tracker</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#34D399] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <p className="text-xs text-[#A3A3A3] font-sans">
                    Explore 31 verified hands-on security labs, CTF challenges, and flag captures.
                  </p>
                </div>
                <span className="text-[11px] font-mono text-[#34D399] pt-3">31 Completed Labs &rarr;</span>
              </Link>

              <Link
                href="/writeups"
                className="group flex flex-col justify-between rounded-lg border border-[#262626] bg-[#0c0c0c] p-4 hover:border-[#34D399]/40 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[#F5F5F5] text-xs font-semibold">
                    <span>CTF Walkthroughs</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#34D399] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <p className="text-xs text-[#A3A3A3] font-sans">
                    Read comprehensive exploitation narratives across INE, Pentest Garage, and TryHackMe.
                  </p>
                </div>
                <span className="text-[11px] font-mono text-[#34D399] pt-3">31 Walkthroughs &rarr;</span>
              </Link>

              <Link
                href="/knowledge"
                className="group flex flex-col justify-between rounded-lg border border-[#262626] bg-[#0c0c0c] p-4 hover:border-[#34D399]/40 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[#F5F5F5] text-xs font-semibold">
                    <span>Knowledge Base</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#34D399] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <p className="text-xs text-[#A3A3A3] font-sans">
                    Review structured domain notes, Linux internals, protocol breakdowns, and checklists.
                  </p>
                </div>
                <span className="text-[11px] font-mono text-[#34D399] pt-3">8 Security Domains &rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
