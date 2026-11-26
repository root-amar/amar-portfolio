"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Projects", href: "/#projects" },
  { name: "Activity", href: "/activity" },
  { name: "Write-ups", href: "/writeups" },
  { name: "Evidence", href: "/evidence" },
  { name: "Knowledge Base", href: "/knowledge" },
  { name: "Research", href: "/research" },
  { name: "About", href: "/about" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#262626] bg-[#090909]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Understated Wordmark */}
        <Link
          href="/"
          className="group flex items-center font-mono text-sm tracking-tight text-[#F5F5F5] hover:text-[#34D399] transition-colors"
        >
          <span className="font-semibold text-base tracking-tight">Amar P.</span>
        </Link>

        {/* Desktop Navigation: Amar P. | Projects | Write-ups | Knowledge Base | About */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-mono">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : link.href.startsWith("/#")
                ? false
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`transition-colors py-1 uppercase tracking-wider ${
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

        {/* Understated Status Pill / Indicator */}
        <div className="hidden md:flex items-center gap-2 font-mono text-xs text-[#737373]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
          <span>Research Active</span>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="inline-flex md:hidden items-center justify-center p-1.5 rounded border border-[#262626] text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#121212] transition-colors"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5 text-[#A3A3A3]" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#262626] bg-[#0c0c0c] px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded text-xs font-mono uppercase tracking-wider text-[#A3A3A3] hover:text-[#34D399] hover:bg-[#171717] transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-2 border-t border-[#262626] px-3 flex items-center gap-2 text-xs font-mono text-[#737373]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
            <span>Penetration Tester &amp; Security Researcher</span>
          </div>
        </div>
      )}
    </header>
  );
}
