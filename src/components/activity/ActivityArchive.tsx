"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { LabActivity, ActivityPlatform, ActivityType } from "@/types";
import {
  ACTIVITY_PLATFORMS,
  ACTIVITY_TYPES,
  filterActivities,
} from "@/lib/activity";
import {
  ArrowLeft,
  ArrowUpRight,
  FileText,
  Shield,
  Target,
  FileCode,
  FlaskConical,
  Layers,
  Search,
  X,
  Filter,
  Calendar,
} from "lucide-react";

interface ActivityArchiveProps {
  initialActivities: LabActivity[];
}

export function ActivityArchive({ initialActivities }: ActivityArchiveProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("All");
  const [selectedType, setSelectedType] = useState<string>("All");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

  // Filter activities
  const filteredActivities = useMemo(() => {
    let result = filterActivities(initialActivities, {
      platform: selectedPlatform,
      type: selectedType,
      query: searchQuery,
    });

    if (sortOrder === "oldest") {
      result = [...result].reverse();
    }

    return result;
  }, [initialActivities, selectedPlatform, selectedType, searchQuery, sortOrder]);

  // Compute platform counts
  const platformCounts = useMemo(() => {
    const counts: Record<string, number> = { All: initialActivities.length };
    ACTIVITY_PLATFORMS.forEach((p) => {
      if (p !== "All") {
        counts[p] = initialActivities.filter((a) => a.platform === p).length;
      }
    });
    return counts;
  }, [initialActivities]);

  // Compute type counts
  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { All: initialActivities.length };
    ACTIVITY_TYPES.forEach((t) => {
      if (t.value !== "All") {
        counts[t.value] = initialActivities.filter(
          (a) => a.type === t.value
        ).length;
      }
    });
    return counts;
  }, [initialActivities]);

  const getPlatformBadge = (platform: ActivityPlatform) => {
    switch (platform) {
      case "INE":
        return "border-emerald-500/30 text-emerald-400 bg-emerald-950/20";
      case "TryHackMe":
        return "border-sky-500/30 text-sky-400 bg-sky-950/20";
      case "Pentest Garage":
        return "border-amber-500/30 text-amber-400 bg-amber-950/20";
      case "Independent Research":
        return "border-purple-500/30 text-purple-400 bg-purple-950/20";
      default:
        return "border-[#262626] text-[#A3A3A3] bg-[#121212]";
    }
  };

  const getActivityTypeIcon = (type: ActivityType) => {
    switch (type) {
      case "walkthrough_published":
        return <FileText className="h-3 w-3 text-sky-400 shrink-0" />;
      case "lab_completed":
        return <Shield className="h-3 w-3 text-emerald-400 shrink-0" />;
      case "challenge_completed":
        return <Target className="h-3 w-3 text-amber-400 shrink-0" />;
      case "evidence_added":
        return <FileCode className="h-3 w-3 text-[#34D399] shrink-0" />;
      case "research_published":
        return <FlaskConical className="h-3 w-3 text-purple-400 shrink-0" />;
      case "track_updated":
        return <Layers className="h-3 w-3 text-neutral-400 shrink-0" />;
    }
  };

  const getActivityTypeLabel = (type: ActivityType) => {
    switch (type) {
      case "walkthrough_published":
        return "Walkthrough Published";
      case "lab_completed":
        return "Lab Completed";
      case "challenge_completed":
        return "Challenge Solved";
      case "evidence_added":
        return "Evidence Vault Indexed";
      case "research_published":
        return "Research Investigation";
      case "track_updated":
        return "Track Updated";
    }
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedPlatform("All");
    setSelectedType("All");
    setSortOrder("newest");
  };

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedPlatform !== "All" ||
    selectedType !== "All" ||
    sortOrder !== "newest";

  return (
    <div className="space-y-12">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-[#737373]">
        <Link href="/" className="hover:text-[#F5F5F5] transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-[#34D399]">Activity Ledger</span>
      </nav>

      {/* Header */}
      <header className="space-y-4 border-b border-[#262626] pb-8">
        <div className="flex items-center gap-2 text-xs font-mono text-[#34D399] uppercase tracking-wider">
          <Calendar className="h-3.5 w-3.5" />
          <span>Operational Activity Ledger</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F5F5]">
          Activity History
        </h1>

        <p className="text-sm sm:text-base text-[#A3A3A3] max-w-3xl font-sans leading-relaxed">
          A chronological stream of verified hands-on lab completions, challenge solutions, published walkthroughs, and evidence artifacts. Every activity entry is derived directly from authentic repository records and lab data.
        </p>

        {/* Quantitative Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 font-mono text-xs">
          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-3 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">
              Total Logged
            </span>
            <span className="text-xl font-bold text-[#F5F5F5]">
              {initialActivities.length}
            </span>
            <span className="text-[10px] text-[#737373] block">
              Verified Events
            </span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-3 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">
              Walkthroughs
            </span>
            <span className="text-xl font-bold text-sky-400">
              {typeCounts["walkthrough_published"] || 0}
            </span>
            <span className="text-[10px] text-[#737373] block">
              Technical Guides
            </span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-3 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">
              Labs &amp; Challenges
            </span>
            <span className="text-xl font-bold text-[#34D399]">
              {(typeCounts["lab_completed"] || 0) + (typeCounts["challenge_completed"] || 0)}
            </span>
            <span className="text-[10px] text-[#737373] block">
              Targets Compromised
            </span>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/60 p-3 space-y-1">
            <span className="text-[10px] text-[#737373] uppercase block">
              Evidence Milestones
            </span>
            <span className="text-xl font-bold text-amber-400">
              {typeCounts["evidence_added"] || 0}
            </span>
            <span className="text-[10px] text-[#737373] block">
              Vault Batches
            </span>
          </div>
        </div>
      </header>

      {/* Filter and Search Bar */}
      <section className="space-y-4 rounded-xl border border-[#262626] bg-[#121212]/50 p-4 sm:p-5">
        {/* Search input + Sort order */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#737373]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search activities by technique, lab title, or concept..."
              className="w-full rounded-lg border border-[#262626] bg-[#0c0c0c] pl-10 pr-9 py-2 text-xs font-mono text-[#F5F5F5] placeholder-[#525252] focus:border-[#34D399] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737373] hover:text-[#F5F5F5]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#737373] shrink-0">Sort:</span>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as "newest" | "oldest")}
              className="rounded-lg border border-[#262626] bg-[#0c0c0c] px-3 py-2 text-xs font-mono text-[#F5F5F5] focus:border-[#34D399] focus:outline-none transition-colors"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>

        {/* Platform Tabs */}
        <div className="space-y-2 pt-2 border-t border-[#1f1f1f]">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#737373]">
            Platform:
          </span>
          <div className="flex flex-wrap gap-2">
            {ACTIVITY_PLATFORMS.map((platform) => {
              const isSelected = selectedPlatform === platform;
              const count = platformCounts[platform] || 0;

              return (
                <button
                  key={platform}
                  onClick={() => setSelectedPlatform(platform)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-mono transition-colors ${
                    isSelected
                      ? "border-[#34D399] bg-[#34D399]/10 text-[#34D399] font-semibold"
                      : "border-[#262626] bg-[#0c0c0c] text-[#A3A3A3] hover:text-[#F5F5F5] hover:border-[#333]"
                  }`}
                >
                  <span>{platform}</span>
                  <span className="text-[10px] text-[#737373]">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Activity Type Tabs */}
        <div className="space-y-2 pt-2 border-t border-[#1f1f1f]">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#737373]">
            Activity Type:
          </span>
          <div className="flex flex-wrap gap-2">
            {ACTIVITY_TYPES.map((type) => {
              const isSelected = selectedType === type.value;
              const count = typeCounts[type.value] || 0;

              return (
                <button
                  key={type.value}
                  onClick={() => setSelectedType(type.value)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-mono transition-colors ${
                    isSelected
                      ? "border-[#34D399] bg-[#34D399]/10 text-[#34D399] font-semibold"
                      : "border-[#262626] bg-[#0c0c0c] text-[#A3A3A3] hover:text-[#F5F5F5] hover:border-[#333]"
                  }`}
                >
                  <span>{type.label}</span>
                  <span className="text-[10px] text-[#737373]">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Filters Bar */}
        {hasActiveFilters && (
          <div className="flex items-center justify-between pt-2 border-t border-[#1f1f1f] text-xs font-mono">
            <span className="text-[#A3A3A3]">
              Showing {filteredActivities.length} of {initialActivities.length} activities
            </span>
            <button
              onClick={resetFilters}
              className="text-[#34D399] hover:underline inline-flex items-center gap-1"
            >
              <X className="h-3 w-3" />
              <span>Reset Filters</span>
            </button>
          </div>
        )}
      </section>

      {/* Main Activity Stream */}
      <section className="space-y-6">
        {filteredActivities.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#262626] bg-[#121212]/30 p-12 text-center space-y-3">
            <Filter className="h-6 w-6 text-[#737373] mx-auto" />
            <h3 className="text-base font-semibold text-[#F5F5F5]">
              No activities found
            </h3>
            <p className="text-xs text-[#737373] max-w-md mx-auto font-sans leading-relaxed">
              No genuine activity records matched your filter criteria. Try adjusting your search query or selecting &quot;All&quot; platforms and types.
            </p>
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded bg-[#F5F5F5] text-[#090909] px-4 py-2 font-mono text-xs font-medium hover:bg-[#34D399] transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#262626] border-y border-[#262626]">
            {filteredActivities.map((act) => {
              const targetUrl = act.actionUrl || act.projectUrl;

              return (
                <article
                  key={act.id}
                  className="group flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-6 py-5 px-3 rounded-lg hover:bg-[#121212]/60 transition-colors"
                >
                  {/* Left Column: Date & Platform */}
                  <div className="flex items-center sm:flex-col sm:items-start gap-2 sm:gap-1.5 sm:w-36 shrink-0 font-mono text-xs">
                    <span className="text-xs font-semibold text-[#F5F5F5]">
                      {act.displayDate}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] border uppercase tracking-wider font-medium ${getPlatformBadge(
                        act.platform
                      )}`}
                    >
                      {act.platform}
                    </span>
                  </div>

                  {/* Middle Column: Details */}
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#737373]">
                        {getActivityTypeIcon(act.type)}
                        <span>{getActivityTypeLabel(act.type)}</span>
                      </span>
                      {act.metadata?.difficulty && (
                        <>
                          <span className="text-[#333]">·</span>
                          <span className="text-[10px] font-mono text-[#A3A3A3]">
                            {act.metadata.difficulty}
                          </span>
                        </>
                      )}
                      {act.metadata?.flagsOrPoints && (
                        <>
                          <span className="text-[#333]">·</span>
                          <span className="text-[10px] font-mono text-[#34D399]">
                            {act.metadata.flagsOrPoints}
                          </span>
                        </>
                      )}
                      {act.metadata?.artifactsCount && (
                        <>
                          <span className="text-[#333]">·</span>
                          <span className="text-[10px] font-mono text-[#34D399]">
                            {act.metadata.artifactsCount} Artifacts
                          </span>
                        </>
                      )}
                      {act.metadata?.category && (
                        <>
                          <span className="text-[#333]">·</span>
                          <span className="text-[10px] font-mono text-[#737373]">
                            {act.metadata.category}
                          </span>
                        </>
                      )}
                    </div>

                    <Link
                      href={targetUrl}
                      className="block font-semibold text-base sm:text-lg text-[#F5F5F5] group-hover:text-[#34D399] transition-colors leading-snug font-sans"
                    >
                      {act.title}
                    </Link>

                    <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
                      {act.description}
                    </p>
                  </div>

                  {/* Right Column: Link */}
                  <div className="shrink-0 pt-1 sm:self-center">
                    <Link
                      href={targetUrl}
                      className="inline-flex items-center gap-1 rounded bg-[#181818] border border-[#262626] px-3 py-1.5 text-xs font-mono text-[#A3A3A3] group-hover:text-[#34D399] group-hover:border-[#34D399]/40 transition-colors"
                    >
                      <span>{act.actionLabel || "View Details"}</span>
                      <ArrowUpRight className="h-3 w-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Footer Navigation */}
      <footer className="border-t border-[#262626] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#737373]">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 hover:text-[#F5F5F5] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/evidence" className="hover:text-[#F5F5F5] transition-colors">
            Evidence Vault
          </Link>
          <span className="text-[#333]">·</span>
          <Link href="/writeups" className="hover:text-[#F5F5F5] transition-colors">
            Write-up Archive
          </Link>
          <span className="text-[#333]">·</span>
          <Link href="/research" className="hover:text-[#F5F5F5] transition-colors">
            Research Journal
          </Link>
          <span className="text-[#333]">·</span>
          <Link href="/labs" className="hover:text-[#F5F5F5] transition-colors">
            Lab Tracker
          </Link>
        </div>
      </footer>
    </div>
  );
}
