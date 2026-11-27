import Link from "next/link";
import { Compass, FileText } from "lucide-react";
import { getTryHackMeStats } from "@/data/tryhackme";

export function Hero() {
  const thmStats = getTryHackMeStats();

  return (
    <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 border-b border-[#262626]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="space-y-8">
          {/* Eyebrow Label */}
          <div className="text-xs font-mono uppercase tracking-widest text-[#34D399]">
            Security Research &amp; Penetration Testing
          </div>

          {/* Large, Text-Focused Introduction */}
          <div className="space-y-3">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#F5F5F5]">
              Amar P.
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl font-mono text-[#A3A3A3] font-medium tracking-tight">
              Penetration Tester &amp; Security Researcher
            </p>
          </div>

          {/* Narrative Paragraphs */}
          <div className="space-y-4 max-w-2xl text-base sm:text-lg text-[#A3A3A3] font-sans leading-relaxed">
            <p className="text-[#F5F5F5] font-normal leading-relaxed text-lg sm:text-xl">
              I investigate application and system vulnerabilities through hands-on security testing, controlled exploitation, and technical analysis.
            </p>
            <p className="text-sm sm:text-base text-[#888888] leading-relaxed">
              My work spans web application security, Linux privilege escalation, network service enumeration, and emerging areas of application security. I focus on understanding why vulnerabilities occur, validating their impact in authorized environments, and documenting reproducible findings with practical remediation guidance.
            </p>
            <p className="text-sm sm:text-base text-[#888888] leading-relaxed">
              Where relevant, I map observed techniques to MITRE ATT&amp;CK® Enterprise and assess vulnerability severity using CVSS v3.1.
            </p>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded bg-[#F5F5F5] text-[#090909] px-5 py-2.5 font-medium hover:bg-[#34D399] transition-colors"
            >
              <span>Explore My Work</span>
              <Compass className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/writeups"
              className="inline-flex items-center gap-2 rounded border border-[#262626] bg-[#121212] text-[#F5F5F5] px-5 py-2.5 hover:border-[#34D399]/40 hover:text-[#34D399] transition-colors"
            >
              <span>Read My Write-ups</span>
              <FileText className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Minimal Key Track Record Indicator */}
          <div className="pt-6 border-t border-[#1f1f1f] flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-xs text-[#737373]">
            <div>
              <span className="text-[#F5F5F5] font-medium">INE eJPT v2 Track</span>
              <span className="text-[#525252] mx-2">·</span>
              <span>15 Labs Documented (100% Solved)</span>
            </div>
            <div>
              <span className="text-[#F5F5F5] font-medium">Pentest Garage</span>
              <span className="text-[#525252] mx-2">·</span>
              <span>12 CTF Challenges (2,150 PTS)</span>
            </div>
            <div>
              <span className="text-[#F5F5F5] font-medium">TryHackMe</span>
              <span className="text-[#525252] mx-2">·</span>
              <span>{thmStats.completedRooms} Rooms Solved ({thmStats.totalFlags} / {thmStats.totalFlags} Flags)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
