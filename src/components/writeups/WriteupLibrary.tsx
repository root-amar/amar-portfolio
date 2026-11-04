"use client";

import { useState, useMemo, useTransition } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { WalkthroughItem } from "@/types";
import {
  Search,
  X,
  Shield,
  Layers,
  Terminal,
  ArrowRight,
  Filter,
  CheckCircle2,
  Calendar,
} from "lucide-react";

interface WriteupLibraryProps {
  walkthroughs: WalkthroughItem[];
}

export function WriteupLibrary({ walkthroughs }: WriteupLibraryProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  // Read initial values from URL query parameters
  const initialQuery = searchParams.get("search") || searchParams.get("q") || "";
  const initialPlatform = searchParams.get("platform") || "All";
  const initialCategory = searchParams.get("category") || "All";
  const initialDifficulty = searchParams.get("difficulty") || "All";

  const [query, setQuery] = useState(initialQuery);
  const [selectedPlatform, setSelectedPlatform] = useState(initialPlatform);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedDifficulty, setSelectedDifficulty] = useState(initialDifficulty);

  const [prevParams, setPrevParams] = useState(searchParams.toString());
  const currentParams = searchParams.toString();
  if (prevParams !== currentParams) {
    setPrevParams(currentParams);
    setQuery(searchParams.get("search") || searchParams.get("q") || "");
    setSelectedPlatform(searchParams.get("platform") || "All");
    setSelectedCategory(searchParams.get("category") || "All");
    setSelectedDifficulty(searchParams.get("difficulty") || "All");
  }

  // Update URL params
  const updateUrl = (
    newQuery: string,
    newPlatform: string,
    newCategory: string,
    newDiff: string
  ) => {
    const params = new URLSearchParams();
    if (newQuery.trim()) params.set("search", newQuery.trim());
    if (newPlatform !== "All") params.set("platform", newPlatform);
    if (newCategory !== "All") params.set("category", newCategory);
    if (newDiff !== "All") params.set("difficulty", newDiff);

    const queryString = params.toString();
    const newPath = queryString ? `/writeups?${queryString}` : "/writeups";

    startTransition(() => {
      // Use replaceState to avoid cluttering browser history on every keystroke
      window.history.replaceState(null, "", newPath);
    });
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    updateUrl(val, selectedPlatform, selectedCategory, selectedDifficulty);
  };

  const handlePlatformChange = (plat: string) => {
    setSelectedPlatform(plat);
    updateUrl(query, plat, selectedCategory, selectedDifficulty);
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    updateUrl(query, selectedPlatform, cat, selectedDifficulty);
  };

  const handleDifficultyChange = (diff: string) => {
    setSelectedDifficulty(diff);
    updateUrl(query, selectedPlatform, selectedCategory, diff);
  };

  const handleResetFilters = () => {
    setQuery("");
    setSelectedPlatform("All");
    setSelectedCategory("All");
    setSelectedDifficulty("All");
    startTransition(() => {
      router.replace("/writeups");
    });
  };

  // Extract unique categories and counts
  const categories = useMemo(() => {
    const set = new Set<string>();
    walkthroughs.forEach((w) => {
      if (w.category) set.add(w.category);
    });
    return Array.from(set).sort();
  }, [walkthroughs]);

  // Extract unique platforms
  const platforms = ["All", "INE", "Pentest Garage", "TryHackMe"];
  const difficulties = ["All", "Easy", "Medium", "Hard", "Not specified"];

  // Filter walkthroughs
  const filteredWalkthroughs = useMemo(() => {
    const q = query.trim().toLowerCase();

    return walkthroughs.filter((item) => {
      // Platform filter
      if (selectedPlatform !== "All" && item.platform !== selectedPlatform) {
        return false;
      }

      // Category filter
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }

      // Difficulty filter
      if (selectedDifficulty !== "All" && item.difficulty !== selectedDifficulty) {
        return false;
      }

      // Search Query filter across:
      // Title, Platform, Category, Target OS, Target IP, Date, Flags, Summary, MITRE, Headings, and Search Body
      if (q) {
        const inTitle = item.title.toLowerCase().includes(q);
        const inPlatform = item.platform.toLowerCase().includes(q);
        const inCategory = item.category.toLowerCase().includes(q);
        const inDifficulty = item.difficulty.toLowerCase().includes(q);
        const inSummary = item.summary.toLowerCase().includes(q);
        const inTargetOS = item.targetOS.toLowerCase().includes(q);
        const inTargetIP = item.targetIP ? item.targetIP.toLowerCase().includes(q) : false;
        const inBody = item.searchBody ? item.searchBody.toLowerCase().includes(q) : false;
        const inMitre = item.mitreAttack.some(
          (m) =>
            m.tactic.toLowerCase().includes(q) ||
            m.techniqueId.toLowerCase().includes(q) ||
            m.techniqueName.toLowerCase().includes(q)
        );
        const inHeadings = item.headings.some((h) => h.title.toLowerCase().includes(q));

        if (
          !inTitle &&
          !inPlatform &&
          !inCategory &&
          !inDifficulty &&
          !inSummary &&
          !inTargetOS &&
          !inTargetIP &&
          !inBody &&
          !inMitre &&
          !inHeadings
        ) {
          return false;
        }
      }

      return true;
    });
  }, [walkthroughs, query, selectedPlatform, selectedCategory, selectedDifficulty]);

  const hasActiveFilters =
    query.trim() !== "" ||
    selectedPlatform !== "All" ||
    selectedCategory !== "All" ||
    selectedDifficulty !== "All";

  return (
    <div className="space-y-8">
      {/* Search & Filter Controls Panel */}
      <div className="rounded-lg border border-[#262626] bg-[#121212] p-4 sm:p-6 space-y-5">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#888888]" />
          <input
            type="text"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search walkthroughs by title, command, CVE, technique, or body text..."
            className="w-full rounded-md border border-[#262626] bg-[#090909] pl-10 pr-10 py-2.5 text-sm text-[#F5F5F5] placeholder-[#666666] focus:border-[#34D399] focus:outline-none transition-colors font-sans"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleQueryChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#888888] hover:text-[#F5F5F5] transition-colors"
              title="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Filter Rows */}
        <div className="space-y-4">
          {/* Platform Pills */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="text-[#888888] flex items-center gap-1 mr-1 text-[11px] uppercase tracking-wider">
              <Layers className="h-3 w-3 text-[#34D399]" />
              Platform:
            </span>
            {platforms.map((p) => {
              const isSelected = selectedPlatform === p;
              const count =
                p === "All"
                  ? walkthroughs.length
                  : walkthroughs.filter((w) => w.platform === p).length;

              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => handlePlatformChange(p)}
                  className={`px-3 py-1 rounded text-xs transition-colors border ${
                    isSelected
                      ? "bg-[#34D399]/10 border-[#34D399] text-[#34D399] font-medium"
                      : "bg-[#090909] border-[#262626] text-[#888888] hover:border-[#404040] hover:text-[#F5F5F5]"
                  }`}
                >
                  {p} <span className="opacity-60 text-[10px]">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Category & Difficulty Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#1f1f1f]">
            {/* Category Dropdown */}
            <div className="space-y-1.5 font-mono text-xs">
              <label className="text-[11px] text-[#888888] flex items-center gap-1 uppercase tracking-wider">
                <Filter className="h-3 w-3 text-[#34D399]" />
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full rounded border border-[#262626] bg-[#090909] px-3 py-1.5 text-xs text-[#F5F5F5] focus:border-[#34D399] focus:outline-none"
              >
                <option value="All">All Categories ({walkthroughs.length})</option>
                {categories.map((cat) => {
                  const count = walkthroughs.filter((w) => w.category === cat).length;
                  return (
                    <option key={cat} value={cat}>
                      {cat} ({count})
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Difficulty Selector */}
            <div className="space-y-1.5 font-mono text-xs">
              <label className="text-[11px] text-[#888888] flex items-center gap-1 uppercase tracking-wider">
                <Shield className="h-3 w-3 text-[#34D399]" />
                Difficulty
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => handleDifficultyChange(e.target.value)}
                className="w-full rounded border border-[#262626] bg-[#090909] px-3 py-1.5 text-xs text-[#F5F5F5] focus:border-[#34D399] focus:outline-none"
              >
                {difficulties.map((diff) => {
                  const count =
                    diff === "All"
                      ? walkthroughs.length
                      : walkthroughs.filter((w) => w.difficulty === diff).length;
                  return (
                    <option key={diff} value={diff}>
                      {diff} ({count})
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
        </div>

        {/* Status bar & Active Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#1f1f1f] font-mono text-xs">
          <div className="text-[#888888]">
            Showing{" "}
            <span className="text-[#34D399] font-semibold">
              {filteredWalkthroughs.length}
            </span>{" "}
            of {walkthroughs.length} walkthroughs
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1 text-[11px] text-[#888888] hover:text-[#F5F5F5] transition-colors underline underline-offset-4"
            >
              <X className="h-3 w-3" />
              <span>Reset all filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Results List */}
      {filteredWalkthroughs.length === 0 ? (
        <div className="rounded-lg border border-[#262626] bg-[#121212] p-12 text-center space-y-4 font-mono">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1a1a1a] text-[#888888] border border-[#262626]">
            <Search className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-[#F5F5F5]">
              No walkthroughs match your filter criteria
            </h3>
            <p className="text-xs text-[#888888] max-w-md mx-auto">
              Try adjusting your search terms, removing filters, or resetting to view all available walkthroughs.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#1a1a1a] border border-[#262626] text-xs text-[#34D399] hover:bg-[#222222] transition-colors"
          >
            <X className="h-3.5 w-3.5" />
            <span>Clear all filters</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredWalkthroughs.map((w) => (
            <article
              key={w.slug}
              className="group rounded-lg border border-[#262626] bg-[#121212] p-6 space-y-4 hover:border-[#34D399]/40 transition-colors"
            >
              {/* Card Meta Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1f1f1f] pb-3.5 font-mono text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[#34D399] font-medium">{w.platform}</span>
                  <span className="text-[#404040]">/</span>
                  <span className="text-[#A3A3A3]">{w.category}</span>
                  <span className="text-[#404040]">/</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] border ${
                      w.difficulty === "Easy"
                        ? "border-emerald-500/30 text-emerald-400 bg-emerald-950/20"
                        : w.difficulty === "Medium"
                        ? "border-amber-500/30 text-amber-400 bg-amber-950/20"
                        : w.difficulty === "Hard"
                        ? "border-rose-500/30 text-rose-400 bg-rose-950/20"
                        : "border-[#333333] text-[#888888] bg-[#181818]"
                    }`}
                  >
                    {w.difficulty}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-[11px] text-[#737373]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {w.date}
                  </span>
                  <span>•</span>
                  <span className="text-[#D4D4D4] inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3 text-[#34D399]" />
                    {w.flagsCaptured}
                  </span>
                </div>
              </div>

              {/* Title & Excerpt */}
              <div className="space-y-2">
                <h2 className="text-xl sm:text-2xl font-bold text-[#F5F5F5] leading-snug">
                  <Link
                    href={`/writeups/${w.slug}`}
                    className="group-hover:text-[#34D399] transition-colors"
                  >
                    {w.title}
                  </Link>
                </h2>
                <p className="text-sm text-[#A3A3A3] font-sans leading-relaxed line-clamp-2">
                  {w.summary}
                </p>
              </div>

              {/* Card Footer Indicators */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 font-mono text-xs border-t border-[#1f1f1f]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded bg-[#090909] px-2.5 py-1 border border-[#262626] text-[11px] text-[#888888]">
                    <Terminal className="h-3 w-3 text-[#34D399]" />
                    <span>OS: {w.targetOS}</span>
                  </span>

                  {w.cvss && (
                    <span className="inline-flex items-center gap-1 rounded bg-[#090909] px-2.5 py-1 border border-[#262626] text-[11px] text-[#888888]">
                      <Shield className="h-3 w-3 text-[#34D399]" />
                      <span>CVSS {w.cvss.score} ({w.cvss.severity})</span>
                    </span>
                  )}

                  {w.mitreAttack.length > 0 && (
                    <span className="inline-flex items-center gap-1 rounded bg-[#090909] px-2.5 py-1 border border-[#262626] text-[11px] text-[#888888]">
                      <span>{w.mitreAttack.length} MITRE TTPs</span>
                    </span>
                  )}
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
      )}
    </div>
  );
}
