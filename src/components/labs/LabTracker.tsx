"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { LabItem } from "@/types";
import { Search, ExternalLink, Filter, CheckCircle2, Shield } from "lucide-react";

interface LabTrackerProps {
  initialLabs: LabItem[];
}

const PLATFORMS = ["All", "INE", "Pentest Garage", "TryHackMe"] as const;
const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"] as const;

export function LabTracker({ initialLabs }: LabTrackerProps) {
  const [search, setSearch] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");

  // Safely synchronize platform query parameter from URL after initial render without blocking Suspense
  useEffect(() => {
    const syncPlatformFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const platformParam = params.get("platform");
      if (platformParam) {
        const matched = PLATFORMS.find(
          (p) => p.toLowerCase() === platformParam.toLowerCase()
        );
        setSelectedPlatform(matched || platformParam);
      } else {
        setSelectedPlatform("All");
      }
    };

    syncPlatformFromUrl();

    const handlePopState = () => {
      syncPlatformFromUrl();
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handlePlatformChange = useCallback((platform: string) => {
    setSelectedPlatform(platform);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (platform === "All") {
        url.searchParams.delete("platform");
      } else {
        url.searchParams.set("platform", platform);
      }
      window.history.pushState({}, "", url.toString());
    }
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearch("");
    setSelectedPlatform("All");
    setSelectedDifficulty("All");
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("platform");
      window.history.pushState({}, "", url.toString());
    }
  }, []);

  const filteredLabs = initialLabs.filter((lab) => {
    const matchesSearch =
      lab.name.toLowerCase().includes(search.toLowerCase()) ||
      lab.trackOrCategory.toLowerCase().includes(search.toLowerCase()) ||
      lab.techniques.some((t) => t.toLowerCase().includes(search.toLowerCase()));

    const matchesPlatform =
      selectedPlatform === "All" || lab.platform.toLowerCase() === selectedPlatform.toLowerCase();

    const matchesDifficulty =
      selectedDifficulty === "All" || lab.difficulty === selectedDifficulty;

    return matchesSearch && matchesPlatform && matchesDifficulty;
  });

  return (
    <div className="space-y-6">
      {/* Controls: Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        {/* Search input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A3A3A3]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by challenge name, technique, or category..."
            className="w-full rounded border border-[#262626] bg-[#121212] py-2 pl-9 pr-4 text-xs font-mono text-[#F5F5F5] placeholder-[#737373] focus:border-[#34D399] focus:outline-none"
          />
        </div>

        {/* Filter controls */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          {/* Platform filter tabs */}
          <div className="flex rounded border border-[#262626] bg-[#121212] p-0.5">
            {PLATFORMS.map((p) => (
              <button
                key={p}
                onClick={() => handlePlatformChange(p)}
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

          {/* Difficulty filter dropdown */}
          <div className="flex items-center gap-1.5 rounded border border-[#262626] bg-[#121212] px-3 py-1 text-[#A3A3A3]">
            <Filter className="h-3 w-3" />
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="bg-transparent text-xs text-[#F5F5F5] focus:outline-none cursor-pointer"
            >
              {DIFFICULTIES.map((d) => (
                <option key={d} value={d} className="bg-[#121212] text-[#F5F5F5]">
                  Difficulty: {d}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs font-mono text-[#A3A3A3]">
        <span>
          Showing {filteredLabs.length} of {initialLabs.length} completed labs & challenges
        </span>
        {(search || selectedPlatform !== "All" || selectedDifficulty !== "All") && (
          <button
            onClick={handleResetFilters}
            className="text-[#34D399] hover:underline"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Usable Table View (Desktop & Tablet) */}
      <div className="hidden sm:block overflow-hidden rounded-lg border border-[#262626] bg-[#121212]">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="border-b border-[#262626] bg-[#181818] text-[#A3A3A3] uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Challenge / Lab Name</th>
                <th className="py-3 px-4">Platform</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Difficulty</th>
                <th className="py-3 px-4">Result</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Write-up</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#262626] text-[#F5F5F5]">
              {filteredLabs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-[#A3A3A3]">
                    No labs or challenges match the active filters.
                  </td>
                </tr>
              ) : (
                filteredLabs.map((lab) => (
                  <tr
                    key={lab.id}
                    className="hover:bg-[#181818]/60 transition-colors group"
                  >
                    <td className="py-3.5 px-4 font-semibold text-[#F5F5F5]">
                      <div className="space-y-1">
                        <div>{lab.name}</div>
                        <div className="flex flex-wrap gap-1 font-normal text-[10px] text-[#A3A3A3]">
                          {lab.techniques.slice(0, 2).map((tech) => (
                            <span
                              key={tech}
                              className="rounded bg-[#090909] px-1.5 py-0.2 border border-[#262626]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-[#A3A3A3]">
                      <span className="inline-flex items-center gap-1 rounded bg-[#090909] px-2 py-0.5 border border-[#262626] text-[11px]">
                        <Shield className="h-2.5 w-2.5 text-[#34D399]" />
                        {lab.platform}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[#A3A3A3] text-[11px]">
                      {lab.trackOrCategory}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] border ${
                          lab.difficulty === "Easy"
                            ? "border-emerald-500/30 text-emerald-400 bg-emerald-950/20"
                            : lab.difficulty === "Medium"
                            ? "border-amber-500/30 text-amber-400 bg-amber-950/20"
                            : "border-rose-500/30 text-rose-400 bg-rose-950/20"
                        }`}
                      >
                        {lab.difficulty}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[#A3A3A3] text-[11px]">
                      {lab.flagsOrPoints}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#34D399]">
                        <CheckCircle2 className="h-3 w-3" />
                        {lab.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {lab.writeupSlug ? (
                        <Link
                          href={`/writeups/${lab.writeupSlug}`}
                          className="inline-flex items-center gap-1 text-[#34D399] hover:underline"
                        >
                          <span>Report</span>
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      ) : (
                        <span className="text-[#A3A3A3] text-[11px]">Verified</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Accessible List / Cards View for Mobile */}
      <div className="sm:hidden space-y-3">
        {filteredLabs.length === 0 ? (
          <div className="py-8 text-center text-xs font-mono text-[#A3A3A3] rounded border border-[#262626] bg-[#121212]">
            No challenges match filters.
          </div>
        ) : (
          filteredLabs.map((lab) => (
            <div
              key={lab.id}
              className="rounded-lg border border-[#262626] bg-[#121212] p-4 space-y-2.5 font-mono text-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-semibold text-[#F5F5F5]">{lab.name}</h4>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded border ${
                    lab.difficulty === "Easy"
                      ? "border-emerald-500/30 text-emerald-400"
                      : lab.difficulty === "Medium"
                      ? "border-amber-500/30 text-amber-400"
                      : "border-rose-500/30 text-rose-400"
                  }`}
                >
                  {lab.difficulty}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#A3A3A3]">
                <span>{lab.platform}</span>
                <span>•</span>
                <span>{lab.trackOrCategory}</span>
                <span>•</span>
                <span className="text-[#34D399]">{lab.flagsOrPoints}</span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#262626]">
                <span className="flex items-center gap-1 text-[#34D399] text-[11px]">
                  <CheckCircle2 className="h-3 w-3" />
                  {lab.status}
                </span>
                {lab.writeupSlug && (
                  <Link
                    href={`/writeups/${lab.writeupSlug}`}
                    className="inline-flex items-center gap-1 text-xs text-[#34D399] hover:underline"
                  >
                    <span>Read Report</span>
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
