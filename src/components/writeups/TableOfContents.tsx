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
    <aside className="font-mono text-xs">
      {/* Mobile collapsible drawer */}
      <div className="lg:hidden rounded-lg border border-[#262626] bg-[#121212] p-4 mb-8">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between text-[#F5F5F5] font-medium"
        >
          <span className="flex items-center gap-2">
            <List className="h-4 w-4 text-[#34D399]" />
            <span>Table of Contents ({headings.length})</span>
          </span>
          {isOpen ? (
            <ChevronUp className="h-4 w-4 text-[#888888]" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[#888888]" />
          )}
        </button>

        {isOpen && (
          <nav className="mt-4 space-y-1.5 border-t border-[#262626] pt-3 text-xs">
            {headings.map((h, i) => (
              <a
                key={i}
                href={`#${h.id}`}
                onClick={() => setIsOpen(false)}
                className={`block py-1 text-[#888888] hover:text-[#34D399] transition-colors ${
                  h.level === 3 ? "pl-4 text-[11px]" : "font-medium text-[#D4D4D4]"
                }`}
              >
                {h.title}
              </a>
            ))}
          </nav>
        )}
      </div>

      {/* Desktop sticky sidebar with minimal left rule */}
      <div className="hidden lg:block sticky top-24 pl-5 border-l border-[#262626] space-y-3">
        <div className="text-[11px] font-semibold text-[#888888] uppercase tracking-wider">
          On this page
        </div>
        <nav className="max-h-[calc(100vh-10rem)] overflow-y-auto space-y-2 pr-2 text-xs">
          {headings.map((h, i) => (
            <a
              key={i}
              href={`#${h.id}`}
              className={`block leading-snug transition-colors ${
                h.level === 3
                  ? "pl-3 text-[11px] text-[#737373] hover:text-[#34D399]"
                  : "text-[#A3A3A3] hover:text-[#F5F5F5] font-medium"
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
