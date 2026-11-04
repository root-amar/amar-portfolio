"use client";

import { useState } from "react";
import { List, ChevronDown, ChevronUp } from "lucide-react";
import { WalkthroughHeading } from "@/types";

interface TableOfContentsProps {
  headings: WalkthroughHeading[];
}

export function TableOfContents({ headings }: TableOfContentsProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!headings || headings.length === 0) return null;

  return (
    <aside className="space-y-3 font-mono text-xs">
      {/* Mobile toggle */}
      <div className="lg:hidden rounded-lg border border-[#303030] bg-[#171717] p-4">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between text-[#F5F5F5] font-semibold"
        >
          <span className="flex items-center gap-2">
            <List className="h-4 w-4 text-[#34D399]" />
            <span>Table of Contents ({headings.length})</span>
          </span>
          {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        {isOpen && (
          <nav className="mt-4 space-y-1.5 border-t border-[#303030] pt-3 text-xs">
            {headings.map((h, i) => (
              <a
                key={i}
                href={`#${h.id}`}
                onClick={() => setIsOpen(false)}
                className={`block py-1 text-[#A3A3A3] hover:text-[#34D399] transition-colors ${
                  h.level === 3 ? "pl-4 text-[11px]" : "font-medium text-[#F5F5F5]"
                }`}
              >
                {h.title}
              </a>
            ))}
          </nav>
        )}
      </div>

      {/* Desktop sticky sidebar */}
      <div className="hidden lg:block sticky top-24 rounded-lg border border-[#303030] bg-[#171717] p-5 space-y-3">
        <div className="flex items-center gap-2 pb-2 border-b border-[#303030] text-xs font-semibold text-[#F5F5F5] uppercase tracking-wider">
          <List className="h-3.5 w-3.5 text-[#34D399]" />
          <span>Contents</span>
        </div>
        <nav className="max-h-[calc(100vh-12rem)] overflow-y-auto space-y-1 pr-1 text-xs">
          {headings.map((h, i) => (
            <a
              key={i}
              href={`#${h.id}`}
              className={`block py-1 leading-snug text-[#A3A3A3] hover:text-[#34D399] transition-colors ${
                h.level === 3 ? "pl-3 text-[11px] text-[#888888]" : "font-medium"
              }`}
            >
              {h.title}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}
