"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ECPPTModule,
  ECPPTRoom,
  ECPPTStatus,
  getModuleStatus,
} from "@/data/projects/ine-ecppt";
import { ArrowRight, CheckCircle2, Circle, Clock, Search } from "lucide-react";

interface ECPPTModuleBrowserProps {
  modules: ECPPTModule[];
  rooms: ECPPTRoom[];
}

const STATUS_FILTERS: Array<"All" | ECPPTStatus> = [
  "All",
  "Planned",
  "In Progress",
  "Completed",
];

function StatusBadge({ status }: { status: ECPPTStatus }) {
  if (status === "Completed") {
    return (
      <span className="inline-flex items-center gap-1 rounded border border-[#34D399]/30 bg-[#34D399]/10 px-2 py-0.5 text-[10px] font-mono text-[#34D399]">
        <CheckCircle2 className="h-3 w-3" />
        <span>Completed</span>
      </span>
    );
  }
  if (status === "In Progress") {
    return (
      <span className="inline-flex items-center gap-1 rounded border border-[#EF4444]/35 bg-[#EF4444]/10 px-2 py-0.5 text-[10px] font-mono text-[#F87171]">
        <Clock className="h-3 w-3" />
        <span>In Progress</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded border border-[#262626] bg-[#171717] px-2 py-0.5 text-[10px] font-mono text-[#A3A3A3]">
      <Circle className="h-2.5 w-2.5" />
      <span>Planned</span>
    </span>
  );
}

export function ECPPTModuleBrowser({ modules, rooms }: ECPPTModuleBrowserProps) {
  const [statusFilter, setStatusFilter] = useState<"All" | ECPPTStatus>("All");
  const [query, setQuery] = useState("");

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();

    return modules
      .map((mod) => {
        const modStatus = getModuleStatus(mod.id, rooms);
        const modRooms = rooms.filter((r) => r.moduleId === mod.id);

        const matchingRooms = modRooms.filter((r) => {
          const matchesStatus = statusFilter === "All" || r.status === statusFilter;
          const matchesQuery =
            q.length === 0 ||
            r.title.toLowerCase().includes(q) ||
            r.description.toLowerCase().includes(q) ||
            mod.title.toLowerCase().includes(q) ||
            mod.domain.toLowerCase().includes(q);
          return matchesStatus && matchesQuery;
        });

        const matchesModHeader =
          (statusFilter === "All" || modStatus === statusFilter) &&
          (q.length === 0 ||
            mod.title.toLowerCase().includes(q) ||
            mod.domain.toLowerCase().includes(q) ||
            mod.summary.toLowerCase().includes(q));

        return {
          mod,
          modStatus,
          rooms: matchingRooms,
          visible: matchingRooms.length > 0 || (matchesModHeader && modRooms.length === 0),
        };
      })
      .filter((entry) => entry.visible);
  }, [modules, rooms, statusFilter, query]);

  return (
    <div className="space-y-6">
      {/* Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#737373]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter modules, domains, or room titles..."
            aria-label="Filter eCPPT modules and rooms"
            className="w-full rounded border border-[#262626] bg-[#121212] py-2 pl-9 pr-4 text-xs font-mono text-[#F5F5F5] placeholder-[#737373] focus:border-[#EF4444]/60 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
          {STATUS_FILTERS.map((status) => {
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded px-3 py-1.5 border transition-colors ${
                  active
                    ? "border-[#EF4444]/50 bg-[#EF4444]/10 text-[#F5F5F5]"
                    : "border-[#262626] bg-[#121212] text-[#A3A3A3] hover:text-[#F5F5F5]"
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>
      </div>

      {/* Module Directory */}
      {filteredModules.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[#262626] bg-[#121212]/30 p-8 text-center space-y-2">
          <p className="text-sm font-mono text-[#F5F5F5]">
            No modules or rooms match the current filter.
          </p>
          <p className="text-xs font-sans text-[#737373]">
            Adjust the status filter or clear your search query to view all 10 eCPPT preparation modules.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredModules.map(({ mod, modStatus, rooms: modRooms }) => (
            <section
              key={mod.id}
              className="rounded-lg border border-[#262626] bg-[#121212]/60 p-5 sm:p-6 space-y-4 hover:border-[#363636] transition-colors"
            >
              {/* Module Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-[#262626] pb-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="text-[#F87171] font-semibold">
                      MODULE {mod.number}
                    </span>
                    <span className="text-[#525252]">·</span>
                    <span className="text-[#A3A3A3] uppercase tracking-wider text-[11px]">
                      {mod.domain}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#F5F5F5] tracking-tight">
                    {mod.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A3A3A3] font-sans leading-relaxed max-w-3xl">
                    {mod.summary}
                  </p>
                </div>

                <div className="shrink-0">
                  <StatusBadge status={modStatus} />
                </div>
              </div>

              {/* Module Rooms */}
              {modRooms.length === 0 ? (
                <p className="text-xs font-mono text-[#737373]">
                  No rooms assigned to this module yet.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {modRooms.map((room) => (
                    <article
                      key={room.slug}
                      className="rounded border border-[#262626] bg-[#0c0c0c] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#EF4444]/40 transition-colors"
                    >
                      <div className="space-y-2 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                          <StatusBadge status={room.status} />
                          <span className="text-[#525252]">·</span>
                          <span className="text-[#A3A3A3]">{room.difficulty}</span>
                          <span className="text-[#525252]">·</span>
                          <span className="text-[#737373] truncate">{room.environment}</span>
                        </div>

                        <h4 className="text-sm sm:text-base font-semibold text-[#F5F5F5]">
                          <Link
                            href={`/projects/ine/ecppt/${room.slug}`}
                            className="hover:text-[#F87171] transition-colors"
                          >
                            {room.title}
                          </Link>
                        </h4>

                        <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed max-w-2xl">
                          {room.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-[11px] text-[#737373]">
                          <span>
                            Tasks: {room.tasks.filter((t) => t.completed).length}/{room.tasks.length}
                          </span>
                          {room.relatedNotes.length > 0 && (
                            <>
                              <span className="text-[#333]">·</span>
                              <span>{room.relatedNotes.length} Knowledge Ref</span>
                            </>
                          )}
                          {room.relatedWriteups.length > 0 && (
                            <>
                              <span className="text-[#333]">·</span>
                              <span>{room.relatedWriteups.length} Related Write-up</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="shrink-0 flex items-center gap-3 font-mono text-xs">
                        <Link
                          href={`/projects/ine/ecppt/${room.slug}`}
                          className="inline-flex items-center gap-1.5 rounded border border-[#262626] bg-[#121212] px-3.5 py-2 text-[#F5F5F5] hover:border-[#EF4444]/40 hover:text-[#F87171] transition-colors"
                        >
                          <span>Open Room</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
