"use client";

import { useState, useMemo } from "react";
import { KnowledgeItem } from "@/types";
import { Search, Terminal, CheckCircle2, Clock } from "lucide-react";

interface KnowledgeViewProps {
  items: KnowledgeItem[];
}

export function KnowledgeView({ items }: KnowledgeViewProps) {
  const [search, setSearch] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("All");

  const domains = [
    "All",
    "Networking fundamentals",
    "Linux",
    "Reconnaissance and enumeration",
    "Web application security",
    "SQL injection",
    "Privilege escalation",
    "Active Directory",
    "Security reporting and remediation",
  ];

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.summary.toLowerCase().includes(search.toLowerCase()) ||
        item.tags.some((t) => t.toLowerCase().includes(search.toLowerCase())) ||
        item.content.some((c) => c.toLowerCase().includes(search.toLowerCase()));

      const matchesDomain =
        selectedDomain === "All" || item.domain.toLowerCase() === selectedDomain.toLowerCase();

      return matchesSearch && matchesDomain;
    });
  }, [items, search, selectedDomain]);

  return (
    <div className="space-y-8">
      {/* Search and Domain Pill Filter */}
      <div className="space-y-4">
        <div className="relative max-w-lg">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A3A3A3]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search concepts, tools, or techniques..."
            className="w-full rounded border border-[#262626] bg-[#121212] py-2 pl-9 pr-4 text-xs font-mono text-[#F5F5F5] placeholder-[#737373] focus:border-[#34D399] focus:outline-none"
          />
        </div>

        {/* Domain filter tags */}
        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
          {domains.map((dom) => (
            <button
              key={dom}
              onClick={() => setSelectedDomain(dom)}
              className={`rounded px-3 py-1 border transition-colors ${
                selectedDomain === dom
                  ? "border-[#34D399]/60 bg-[#1e1e1e] text-[#34D399]"
                  : "border-[#262626] bg-[#121212] text-[#A3A3A3] hover:text-[#F5F5F5]"
              }`}
            >
              {dom}
            </button>
          ))}
        </div>
      </div>

      {/* Articles / Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className="rounded-lg border border-[#262626] bg-[#121212] p-6 space-y-4 flex flex-col justify-between hover:border-[#34D399]/40 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span className="text-[#34D399] uppercase tracking-wider text-[10px]">
                  {item.domain}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] border ${
                    item.status === "Published Starter"
                      ? "border-emerald-500/30 text-emerald-400 bg-emerald-950/20"
                      : "border-amber-500/30 text-amber-400 bg-amber-950/20"
                  }`}
                >
                  {item.status === "Published Starter" ? (
                    <CheckCircle2 className="h-2.5 w-2.5" />
                  ) : (
                    <Clock className="h-2.5 w-2.5" />
                  )}
                  {item.status}
                </span>
              </div>

              <h3 className="text-lg font-bold text-[#F5F5F5]">
                {item.title}
              </h3>

              <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
                {item.summary}
              </p>

              {/* Core Checklist / Practical Principles */}
              <div className="pt-2 border-t border-[#262626] space-y-2">
                <span className="text-[10px] uppercase font-mono text-[#A3A3A3] tracking-wider block">
                  Core Practical Principles
                </span>
                <ul className="space-y-1.5 text-xs text-[#A3A3A3] font-sans">
                  {item.content.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#34D399] font-mono select-none">›</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Tools & Tags */}
            <div className="pt-4 border-t border-[#262626] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
              <div className="flex items-center gap-1.5 text-[#A3A3A3]">
                <Terminal className="h-3 w-3 text-[#34D399]" />
                <span>Tools: {item.keyTools.join(", ")}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
