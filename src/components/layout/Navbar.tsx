"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Terminal } from "lucide-react";

const navLinks = [
  { name: "Projects", href: "/#projects" },
  { name: "Lab Tracker", href: "/labs" },
  { name: "Knowledge Base", href: "/knowledge" },
  { name: "Write-ups", href: "/writeups" },
  { name: "About", href: "/about" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#262626] bg-[#090909]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2 font-mono text-sm tracking-tight text-[#F5F5F5] hover:text-[#34D399] transition-colors"
        >
          <div className="flex h-6 w-6 items-center justify-center rounded border border-[#262626] bg-[#121212] text-[#34D399] group-hover:border-[#34D399]/40 transition-colors">
            <Terminal className="h-3.5 w-3.5" />
          </div>
          <span className="font-semibold tracking-normal text-base">Amar P.</span>
          <span className="hidden sm:inline-block text-xs text-[#A3A3A3] font-normal border-l border-[#262626] pl-2 ml-1">
            sec-research
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href.replace("/#", "/"));
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`transition-colors py-1 text-xs uppercase tracking-wider font-mono ${
                  isActive
                    ? "text-[#34D399] font-medium"
                    : "text-[#A3A3A3] hover:text-[#F5F5F5]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Quick status label */}
        <div className="hidden lg:flex items-center gap-2 border border-[#262626] bg-[#121212] px-2.5 py-1 rounded-full text-xs font-mono text-[#A3A3A3]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#34D399] animate-pulse" />
          <span>Research Active</span>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="inline-flex md:hidden items-center justify-center p-1.5 rounded border border-[#262626] text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#121212]"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#262626] bg-[#121212] px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded text-sm font-mono text-[#A3A3A3] hover:text-[#34D399] hover:bg-[#1a1a1a] transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-2 border-t border-[#262626] px-3 flex items-center gap-2 text-xs font-mono text-[#A3A3A3]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
            <span>Research Active — Amar P.</span>
          </div>
        </div>
      )}
    </header>
  );
}
