import Link from "next/link";
import { Compass, FileText } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 border-b border-[#262626]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="space-y-8">
          {/* Restrained Availability Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#121212] px-3.5 py-1 text-xs font-mono text-[#A3A3A3]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
            <span>Available for security research &amp; penetration testing</span>
          </div>

          {/* Editorial Title & Subtitle */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#F5F5F5]">
              Amar P.
            </h1>
            <p className="text-lg sm:text-2xl font-mono text-[#34D399]">
              Ethical Hacker &amp; Security Researcher
            </p>
          </div>

          {/* Narrative Introduction */}
          <div className="space-y-4 text-base sm:text-lg text-[#A3A3A3] font-sans leading-relaxed max-w-2xl">
            <p>
              I explore vulnerabilities, solve complex security challenges, and document what I learn through reproducible penetration testing.
            </p>
            <p className="text-sm sm:text-base text-[#737373]">
              My focus centers on practical attack simulation across real environments: analyzing web application flaws (SSTI to RCE, IDOR, SQLi), auditing Linux internals and privilege escalation vectors, and scoring vulnerabilities against MITRE ATT&amp;CK® and CVSS v3.1 frameworks.
            </p>
          </div>

          {/* Two Simple Action Links */}
          <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-sm">
            <Link
              href="#projects"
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

          {/* Verified Technical Footprint */}
          <div className="pt-6 border-t border-[#262626] flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-[#737373]">
            <span className="flex items-center gap-1.5">
              <span className="text-[#34D399]">✓</span>
              <span className="text-[#A3A3A3]">INE eJPT v2 Track</span> (8/8 Labs Completed)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-[#34D399]">✓</span>
              <span className="text-[#A3A3A3]">Pentest Garage</span> (2,050+ PTS Earned)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-[#34D399]">✓</span>
              <span className="text-[#A3A3A3]">TryHackMe Cyborg</span> (User &amp; Root Flags)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
