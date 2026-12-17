import { Metadata } from "next";
import Link from "next/link";
import { allLabs } from "@/data/labs";
import { allEvidence } from "@/data/evidence";
import { ProjectHeader } from "@/components/projects/ProjectHeader";
import { ProjectMethodology } from "@/components/projects/ProjectMethodology";
import { ProjectLabList } from "@/components/projects/ProjectLabList";
import { ProjectEvidenceGallery } from "@/components/projects/ProjectEvidenceGallery";
import { ProjectObjectives } from "@/components/projects/ProjectObjectives";
import { ProjectRelatedContent } from "@/components/projects/ProjectRelatedContent";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "INE – eJPT v2 Labs — Junior Penetration Tester Track — Amar P.",
  description:
    "Comprehensive hands-on penetration testing workspace documenting 15 completed labs and 64 captured flags across the INE eJPT v2 certification path.",
  path: "/projects/ine-ejpt",
});

const ejptTools = [
  "Nmap & NSE",
  "Metasploit Framework",
  "Hydra",
  "John the Ripper",
  "SMBClient & Enum4linux",
  "Netcat",
  "Gobuster & Dirb",
  "Burp Suite Community",
  "SQLmap",
  "OpenSSL & OpenSSH",
];

const ejptPhases = [
  {
    title: "Assessment Methodologies & Network Recon",
    count: "4 Labs (17 Flags)",
    description:
      "Information gathering, non-intrusive active and passive footprinting, TCP SYN stealth scans, service banner grabbing, anonymous SMB share auditing, and MySQL database credential discovery.",
    techniques: ["TCP SYN Scanning", "Service Fingerprinting", "Samba Enumeration", "Sensitive Dotfile Discovery"],
    tools: ["Nmap", "SMBClient", "OpenSSL", "phpMyAdmin"],
  },
  {
    title: "Host & Network Penetration Testing",
    count: "10 Labs (43 Flags)",
    description:
      "System exploitation, vulnerability research, Metasploit automation, RSYNC daemon auditing, WebDAV abuse, Shellshock (CVE-2014-6271), ProFTPD mod_copy RCE, anonymous Samba webshell deployment, SUID /usr/bin/find escalation, network pivoting with SSH SOCKS and Proxychains, Windows PrintSpoofer, Linux /etc/shadow PrivEsc, and FTP IIS ASPX webshell execution.",
    techniques: ["Shellshock Exploitation", "ProFTPD mod_copy RCE", "Network Pivoting (SSH SOCKS)", "PrintSpoofer PrivEsc", "Shadow Hash Overwrite"],
    tools: ["Metasploit", "Proxychains", "PrintSpoofer", "Hydra", "John the Ripper"],
  },
  {
    title: "Web Application Penetration Testing",
    count: "1 Lab (4 Flags)",
    description:
      "Directory fuzzing, credential brute-forcing, Local File Inclusion (LFI) to source code disclosure, and SQL injection evaluation.",
    techniques: ["LFI Source Extraction", "Directory Fuzzing", "HTTP POST Brute-Force", "SQL Injection"],
    tools: ["Burp Suite", "Hydra", "Gobuster", "SQLmap"],
  },
];

const ejptObjectives = [
  {
    title: "TCP/IP & Assessment Methodologies",
    status: "Completed" as const,
    description: "Mastered host discovery, multi-stage port scanning, banner extraction, and anonymous protocol enumeration.",
  },
  {
    title: "Network Host Exploitation",
    status: "Completed" as const,
    description: "Successfully exploited remote daemons including Shellshock, ProFTPD mod_copy, and WebDAV upload vectors.",
  },
  {
    title: "Linux & Windows Privilege Escalation",
    status: "Completed" as const,
    description: "Elevated from unprivileged footholds to root/SYSTEM via SUID binaries, world-writable shadow files, and PrintSpoofer tokens.",
  },
  {
    title: "Multi-Subnet Pivoting & Tunneling",
    status: "Completed" as const,
    description: "Pivoted through dual-homed compromised hosts using SSH dynamic port forwarding, autoroute, and Proxychains.",
  },
  {
    title: "Web Application Attack Vectors",
    status: "Completed" as const,
    description: "Identified and exploited input validation boundaries, LFI disclosure flaws, and SQL database backends.",
  },
  {
    title: "Curriculum Progression & Advanced Tracks",
    status: "Active" as const,
    description: "Foundational PTS objectives 100% achieved. Active progression transitioning into advanced eWPT and eCPPT tracks.",
  },
];

const ejptRelatedLinks = [
  {
    title: "Host Discovery, Port Fingerprinting & Attack Surface Mapping",
    category: "Reconnaissance",
    href: "/knowledge",
    type: "knowledge" as const,
  },
  {
    title: "Linux Architecture, Permissions & Filesystem Internals",
    category: "Linux Fundamentals",
    href: "/knowledge",
    type: "knowledge" as const,
  },
  {
    title: "Post-Exploitation CTF 1: libssh & Shadow Overwrite",
    category: "Exploitation Walkthrough",
    href: "/writeups/ine-post-exploitation-ctf-1",
    type: "writeup" as const,
  },
  {
    title: "Exploitation CTF 2: Samba Webshell & SUID PrivEsc",
    category: "Exploitation Walkthrough",
    href: "/writeups/ine-exploitation-ctf-2",
    type: "writeup" as const,
  },
  {
    title: "Security Research Journal: Methodology & Criteria",
    category: "Security Research",
    href: "/research",
    type: "research" as const,
  },
];

export default function EJPTProjectPage() {
  const ejptLabs = allLabs.filter(
    (lab) => lab.platform === "INE" && !lab.id.startsWith("ine-ewpt")
  );

  // Filter genuine eJPT evidence items from the Evidence Vault
  const ejptEvidence = allEvidence.filter(
    (e) => e.platform === "INE" && !e.labSlug.startsWith("ine-ewpt")
  );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-16">
      {/* 1. Project Overview Header */}
      <ProjectHeader
        platform="INE Security"
        title="INE — eJPT v2 Practical Labs"
        subtitle="eLearnSecurity Junior Penetration Tester (PTS) Track"
        description="A verifiable, hands-on penetration testing workspace documenting full root-cause analysis, exploitation methodologies, flag recovery, and MITRE ATT&CK mappings across all 15 official INE CTF laboratories."
        status="100% Completed"
        statusType="completed"
        stats={[
          { label: "Completed Skill Labs", value: "15 / 15 Labs" },
          { label: "Flags Captured", value: "64 / 64 Flags" },
          { label: "Evidence Artifacts", value: `${ejptEvidence.length} Captures` },
          { label: "Standard", value: "MITRE ATT&CK®" },
        ]}
        repoUrl="https://github.com/root-amar/INE"
        parentLink={{ label: "INE Tracks", href: "/projects/ine" }}
      />

      {/* 2. Technical Methodology */}
      <ProjectMethodology
        phases={ejptPhases}
        toolsUsed={ejptTools}
      />

      {/* 3. Skill Check Labs Directory */}
      <ProjectLabList
        title="Completed Skill Check Laboratories"
        subtitle="Verifiable hands-on exercises with 100% flag capture rate across 3 core assessment tracks."
        labs={ejptLabs}
      />

      {/* 4. Evidence Vault Integration */}
      <ProjectEvidenceGallery
        platformName="INE"
        evidenceItems={ejptEvidence}
        allEvidenceSearchHref="/evidence?platform=INE"
      />

      {/* 5. Objectives & Competency Mapping */}
      <ProjectObjectives
        objectives={ejptObjectives}
      />

      {/* 6. Related Documentation & Knowledge Links */}
      <ProjectRelatedContent
        links={ejptRelatedLinks}
      />

      {/* Footer Navigation */}
      <footer className="border-t border-[#262626] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#737373]">
        <Link
          href="/projects/ine"
          className="inline-flex items-center gap-1.5 hover:text-[#F5F5F5] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to INE Tracks Hub</span>
        </Link>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/projects/ine-ewpt"
            className="inline-flex items-center gap-1.5 text-[#34D399] hover:underline"
          >
            <span>INE – eWPT Track</span>
          </Link>
          <span className="text-[#333]">·</span>
          <Link
            href="/projects/ine/ecppt"
            className="inline-flex items-center gap-1.5 text-[#F87171] hover:underline"
          >
            <span>INE – eCPPT Workspace</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </footer>
    </div>
  );
}
