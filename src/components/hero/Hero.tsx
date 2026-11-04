import Link from "next/link";
import { FileText, Compass } from "lucide-react";
import { HeroIllustration } from "./HeroIllustration";

export function Hero() {
  return (
    <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 border-b border-[#262626]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Introduction & Actions */}
          <div className="lg:col-span-7 space-y-6">
            {/* Small natural availability label */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#121212] px-3 py-1 text-xs font-mono text-[#A3A3A3]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
              <span>Available for security collaborations & research</span>
            </div>

            {/* Exact Hero Content */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F5F5F5]">
                Amar P.
              </h1>
              <p className="text-lg sm:text-xl font-mono text-[#34D399]">
                Ethical Hacker & Security Researcher
              </p>
            </div>

            {/* Exact Quote */}
            <blockquote className="text-base sm:text-lg text-[#A3A3A3] leading-relaxed max-w-xl font-sans border-l-2 border-[#262626] pl-4 italic">
              &ldquo;I explore vulnerabilities, solve security challenges, and document what I learn through practical penetration testing.&rdquo;
            </blockquote>

            {/* Key verification pills */}
            <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs text-[#A3A3A3]">
              <span className="px-2.5 py-1 rounded border border-[#262626] bg-[#121212]">
                eJPT v2 (8/8 Labs)
              </span>
              <span className="px-2.5 py-1 rounded border border-[#262626] bg-[#121212]">
                Pentest Garage (2,050+ PTS)
              </span>
              <span className="px-2.5 py-1 rounded border border-[#262626] bg-[#121212]">
                TryHackMe (100% Flags)
              </span>
            </div>

            {/* Exact Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-3 font-mono text-sm">
              <Link
                href="/labs"
                className="inline-flex items-center gap-2 rounded bg-[#F5F5F5] text-[#090909] px-5 py-2.5 font-semibold hover:bg-[#34D399] hover:text-[#090909] transition-colors"
              >
                <span>Explore My Work</span>
                <Compass className="h-4 w-4" />
              </Link>
              <Link
                href="/writeups"
                className="inline-flex items-center gap-2 rounded border border-[#262626] bg-[#121212] text-[#F5F5F5] px-5 py-2.5 hover:border-[#34D399]/40 hover:text-[#34D399] transition-colors"
              >
                <span>Read My Write-ups</span>
                <FileText className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Custom Ethical-Hacking Illustration */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <HeroIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
