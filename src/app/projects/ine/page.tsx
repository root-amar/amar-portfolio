import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ewptLabs, getEWPTStats } from "@/data/projects/ine-ewpt";
import {
  ecpptModules,
  ecpptProjectMeta,
  ecpptRooms,
  getECPPTStats,
} from "@/data/projects/ine-ecppt";
import { allLabs } from "@/data/labs";
import { getEvidenceByPlatform } from "@/lib/evidence";
import { ProjectHeader } from "@/components/projects/ProjectHeader";
import { ProjectMethodology } from "@/components/projects/ProjectMethodology";
import { ProjectLabList } from "@/components/projects/ProjectLabList";
import { ProjectEvidenceGallery } from "@/components/projects/ProjectEvidenceGallery";
import { ProjectObjectives } from "@/components/projects/ProjectObjectives";
import { ProjectRelatedContent } from "@/components/projects/ProjectRelatedContent";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "INE Security Tracks — eJPT v2, eWPT & eCPPT — Amar P.",
  description:
    "Unified INE cybersecurity learning tracks overview covering eJPT v2, eWPT, and independent eCPPT preparation by Amar P.",
  path: "/projects/ine",
});

export default function INEOverviewPage() {
  const ejptLabs = allLabs.filter(
    (lab) => lab.platform === "INE" && !lab.id.startsWith("ine-ewpt")
  );
  const ineLabs = allLabs.filter((lab) => lab.platform === "INE");
  const ineEvidence = getEvidenceByPlatform("INE");
  const ewptStats = getEWPTStats(ewptLabs);
  const ecpptStats = getECPPTStats(ecpptModules, ecpptRooms);

  const totalINEFlags = 64 + 13; // 64 flags (eJPT 15 labs) + 13 flags (eWPT 2 labs)

  const tracks = [
    {
      id: "ejpt",
      name: "eJPT v2",
      fullName: "eLearnSecurity Junior Penetration Tester (PTS)",
      status: "Completed",
      accent: "emerald",
      metrics: [
        { label: "Completed Labs", value: `${ejptLabs.length} / ${ejptLabs.length}` },
        { label: "Flags Captured", value: "64 / 64" },
      ],
      description:
        "Completed foundational penetration testing path covering assessment methodologies, network pivoting, Metasploit workflows, host exploitation, and privilege escalation.",
      image: "/image/ejpt-v2-badge.png",
      imageAlt: "eJPT v2 Custom Badge",
      href: "/projects/ine-ejpt",
      cta: "Open eJPT v2 Track",
    },
    {
      id: "ewpt",
      name: "eWPT",
      fullName: "eLearnSecurity Web Application Penetration Tester",
      status: "Active",
      accent: "emerald",
      metrics: [
        { label: "Documented Labs", value: `${ewptStats.completed} Completed` },
        { label: "Curriculum", value: "OWASP & WAPT" },
      ],
      description:
        "Active web application security testing track covering reconnaissance, HTTP analysis, authentication bypass, API verb auditing, and SQL injection.",
      image: "/image/eWPT Cybersecurity Shield Badge.png",
      imageAlt: "eWPT Custom Badge",
      href: "/projects/ine-ewpt",
      cta: "Open eWPT Track",
    },
    {
      id: "ecppt",
      name: "eCPPT",
      fullName: ecpptProjectMeta.fullCertificationName,
      status: "Independent Practice",
      accent: "red",
      metrics: [
        { label: "Modules Scoped", value: `${ecpptStats.totalModules} Modules` },
        { label: "Completed Rooms", value: `${ecpptStats.completedRooms} / ${ecpptStats.totalRooms}` },
      ],
      description: ecpptProjectMeta.introduction,
      image: ecpptProjectMeta.logoPath,
      imageAlt: ecpptProjectMeta.logoAlt,
      href: "/projects/ine/ecppt",
      cta: "Open eCPPT Workspace",
    },
  ];

  const methodologyPhases = [
    {
      title: "Assessment Methodologies & Reconnaissance",
      count: "4 Labs · 17 Flags",
      description:
        "Passive and active information gathering, DNS zone transfers, OSINT, hidden directory bruteforcing, and SMB share auditing.",
      techniques: ["Nmap NSE Scripting", "DNS AXFR", "SMB Enumeration", "OpenSSL Banner Extraction"],
      tools: ["Nmap", "Enum4linux", "Dig", "OpenSSL", "Gobuster"],
    },
    {
      title: "Host & Network Penetration Testing",
      count: "11 Labs · 47 Flags",
      description:
        "System vulnerability exploitation, Metasploit auxiliary and post modules, Linux & Windows privilege escalation, and network pivoting.",
      techniques: ["Metasploit Workflows", "Port Forwarding", "SUID Escalation", "Sudo Misconfigurations"],
      tools: ["Metasploit", "Netcat", "SSH", "LinPEAS", "Hydra"],
    },
    {
      title: "Web Application Penetration Testing",
      count: "2 Labs · 13 Flags",
      description:
        "OWASP Top 10 methodologies, REST API endpoint security, HTTP verb manipulation, and SQLite database extraction.",
      techniques: ["SQL Injection", "API Verb Tampering", "Web Fingerprinting", "Schema Dumping"],
      tools: ["Burp Suite", "cURL", "SQLmap", "WhatWeb", "Wfuzz"],
    },
    {
      title: "Advanced Exploitation & Active Directory",
      count: "10 Modules Scoped",
      description:
        "Preparation curriculum covering multi-network pivoting, Active Directory Kerberos attacks, and binary buffer overflows.",
      techniques: ["Kerberos AS-REP Roasting", "Lateral Movement", "Double Pivoting", "Binary Analysis"],
      tools: ["Impacket", "BloodHound", "CrackMapExec", "GDB", "Chisel"],
    },
  ];

  const ineObjectives = [
    {
      title: "eJPT v2 Certification Curriculum & 15 Skill Check Labs",
      status: "Completed" as const,
      description:
        "100% completion of 15 practical CTFs with 64 flags captured across Assessment Methodologies and Host Exploitation.",
    },
    {
      title: "eWPT Web Application Security Testing Curriculum & Labs",
      status: "Active" as const,
      description:
        "Documenting advanced web vulnerabilities: SQLite injection, API method manipulation, and DNS reconnaissance with 13 flags captured.",
    },
    {
      title: "eCPPT Certified Professional Penetration Tester Workspace",
      status: "Planned" as const,
      description:
        "Independent 10-module study framework covering enterprise network pivoting, Active Directory, and binary analysis.",
    },
  ];

  const ineRelatedLinks = [
    {
      title: "Linux & Windows Privilege Escalation Playbook",
      category: "Methodology",
      href: "/knowledge",
      type: "knowledge" as const,
    },
    {
      title: "Network Pivoting & SSH Tunneling Playbook",
      category: "Network Penetration Testing",
      href: "/knowledge",
      type: "knowledge" as const,
    },
    {
      title: "Cybersecurity Evidence Vault (304 INE Artifacts)",
      category: "Evidence Vault",
      href: "/evidence?platform=INE",
      type: "research" as const,
    },
    {
      title: "TryHackMe Attacktive Directory Walkthrough",
      category: "Active Directory",
      href: "/writeups/tryhackme-attacktive-directory",
      type: "writeup" as const,
    },
    {
      title: "Pentest Garage Level 45 Capstone Walkthrough",
      category: "Advanced Exploitation",
      href: "/writeups/pentest-garage-level-45-capstone",
      type: "writeup" as const,
    },
    {
      title: "Security Research Journal & Technical Findings",
      category: "Independent Research",
      href: "/research",
      type: "research" as const,
    },
  ];

  const toolsUsed = [
    "Nmap",
    "Metasploit",
    "Burp Suite",
    "Hydra",
    "Netcat",
    "Gobuster",
    "SQLmap",
    "Enum4linux",
    "OpenSSL",
    "LinPEAS",
    "Dig",
    "cURL",
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-16">
      {/* 1. Project Header */}
      <ProjectHeader
        platform="INE Ecosystem"
        title="INE Penetration Testing Tracks"
        subtitle="Unified Curriculum Hub — eJPT v2, eWPT & Independent eCPPT Workspace"
        description="Centralized offensive security documentation spanning INE's practical certification paths. Covers verified hands-on labs across assessment methodologies, network pivoting, host exploitation, web application testing, and advanced penetration testing preparation. Quantitative metrics and completion criteria are strictly segregated per track to preserve authentic data integrity."
        status="17 Labs Verified"
        statusType="completed"
        repoUrl="https://github.com/root-amar/INE"
        parentLink={{ label: "Featured Projects", href: "/#projects" }}
        stats={[
          {
            label: "Completed Labs",
            value: `${ineLabs.length} Labs (15 eJPT + 2 eWPT)`,
          },
          {
            label: "Flags Captured",
            value: `${totalINEFlags} Flags (64 eJPT + 13 eWPT)`,
          },
          {
            label: "Evidence Captures",
            value: `${ineEvidence.length} Proofs (Vault)`,
          },
          {
            label: "Curriculum Tracks",
            value: "3 Tracks (eJPT · eWPT · eCPPT)",
          },
        ]}
      />

      {/* 2. Tracks Navigation Cards */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#262626] pb-3">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F5F5F5] font-sans">
              Curriculum Tracks &amp; Certification Paths
            </h2>
            <p className="text-xs text-[#A3A3A3] font-sans">
              Dedicated project environments for each certification path with independent metrics and documentation.
            </p>
          </div>
          <span className="text-xs font-mono text-[#34D399]">
            3 Structured Tracks
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {tracks.map((track) => (
            <article
              key={track.id}
              className={`rounded-xl border border-[#262626] bg-[#121212]/60 overflow-hidden flex flex-col justify-between transition-colors ${
                track.accent === "red"
                  ? "hover:border-[#EF4444]/40"
                  : "hover:border-[#34D399]/40"
              }`}
            >
              <div>
                {/* Shield / Logo Frame */}
                <div
                  className={`border-b border-[#262626] bg-[#090909] flex items-center justify-center ${
                    track.id === "ecppt" ? "p-1" : "p-5"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden flex items-center justify-center">
                    <Image
                      src={track.image}
                      alt={track.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-contain"
                    />
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="font-semibold text-[#F5F5F5] uppercase tracking-wider">
                      {track.name}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] border ${
                        track.accent === "red"
                          ? "border-[#EF4444]/30 bg-[#EF4444]/10 text-[#F87171]"
                          : "border-[#34D399]/30 bg-[#34D399]/10 text-[#34D399]"
                      }`}
                    >
                      {track.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#F5F5F5] leading-snug">
                    {track.fullName}
                  </h3>

                  <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
                    {track.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#262626] font-mono text-xs">
                    {track.metrics.map((m) => (
                      <div key={m.label}>
                        <span className="text-[10px] text-[#737373] uppercase block">
                          {m.label}
                        </span>
                        <span className="text-[#F5F5F5] font-semibold">{m.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[#262626] bg-[#0c0c0c]/60 font-mono text-xs">
                <Link
                  href={track.href}
                  className={`inline-flex items-center gap-1.5 font-medium hover:underline ${
                    track.accent === "red" ? "text-[#F87171]" : "text-[#34D399]"
                  }`}
                >
                  <span>{track.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Unified Lab Directory */}
      <ProjectLabList
        title="Unified INE Skill Check Labs & Challenge Directory"
        subtitle="Complete index of all 17 documented INE hands-on laboratories across eJPT v2 and eWPT tracks with direct walkthrough links."
        labs={ineLabs}
      />

      {/* 4. Technical Methodology Across INE Paths */}
      <ProjectMethodology
        title="Cross-Track Technical Methodology & Domains"
        subtitle="Applied offensive security disciplines across network assessment, host exploitation, and web application testing."
        phases={methodologyPhases}
        toolsUsed={toolsUsed}
      />

      {/* 5. Evidence Vault Showcase */}
      <ProjectEvidenceGallery
        platformName="INE Learning Ecosystem"
        evidenceItems={ineEvidence}
        allEvidenceSearchHref="/evidence?platform=INE"
      />

      {/* 6. Learning Objectives & Milestone Progress */}
      <ProjectObjectives
        title="INE Tracks Milestone Progress"
        subtitle="Status tracking across foundational, intermediate, and advanced practical certification tracks."
        objectives={ineObjectives}
      />

      {/* 7. Connected Notes & Research */}
      <ProjectRelatedContent
        title="Related Security Research & Methodologies"
        links={ineRelatedLinks}
      />

      {/* Footer Navigation */}
      <footer className="border-t border-[#262626] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#737373]">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 hover:text-[#F5F5F5] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Featured Projects</span>
        </Link>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/projects/ine-ejpt" className="hover:text-[#F5F5F5] transition-colors">
            INE — eJPT v2
          </Link>
          <span className="text-[#333]">·</span>
          <Link href="/projects/ine-ewpt" className="hover:text-[#F5F5F5] transition-colors">
            INE — eWPT
          </Link>
          <span className="text-[#333]">·</span>
          <Link href="/projects/ine/ecppt" className="hover:text-[#F5F5F5] transition-colors">
            INE — eCPPT
          </Link>
          <span className="text-[#333]">·</span>
          <Link href="/labs" className="hover:text-[#F5F5F5] transition-colors">
            Lab Tracker
          </Link>
        </div>
      </footer>
    </div>
  );
}
