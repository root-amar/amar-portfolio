import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  tryhackmeProjectMeta,
  tryhackmeRooms,
  getTryHackMeStats,
} from "@/data/tryhackme";
import { allEvidence } from "@/data/evidence";
import { ProjectHeader } from "@/components/projects/ProjectHeader";
import { ProjectMethodology } from "@/components/projects/ProjectMethodology";
import { ProjectEvidenceGallery } from "@/components/projects/ProjectEvidenceGallery";
import { ProjectObjectives } from "@/components/projects/ProjectObjectives";
import { ProjectRelatedContent } from "@/components/projects/ProjectRelatedContent";
import {
  ArrowLeft,
  ArrowRight,
  Shield,
  FileText,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "TryHackMe — CTF & System Penetration Testing — Amar P.",
  description:
    "Comprehensive hands-on penetration testing workspace documenting completed rooms, vulnerability analyses, and privilege escalation methodologies across TryHackMe security labs by Amar P.",
  path: "/projects/tryhackme",
});

const thmPhases = [
  {
    title: "Active Directory & Enterprise Identity",
    count: "1 Room (3 Flags)",
    description:
      "Kerberos pre-authentication username harvesting, AS-REP Roasting against unconstrained accounts, SMB backup share forensics, DRSUAPI NTDS.DIT DCSync, and Pass-the-Hash remote access.",
    techniques: ["Kerbrute User Harvesting", "AS-REP Roasting", "SMB Share Recon", "DCSync Dump", "Pass-the-Hash"],
    tools: ["Kerbrute", "Impacket", "John the Ripper", "Evil-WinRM"],
  },
  {
    title: "Linux Hardening, Forensics & Sudo Escalation",
    count: "1 Room (2 Flags)",
    description:
      "Apache directory indexing exploitation, Squid proxy md5crypt hash cracking, encrypted Borg backup repository extraction, and sudo command substitution privilege escalation.",
    techniques: ["Directory Indexing Recon", "MD5crypt Password Cracking", "Borg Backup Recovery", "Sudo Script Injection"],
    tools: ["Nmap", "Gobuster", "John the Ripper", "Borg", "Bash"],
  },
];

const thmObjectives = [
  {
    title: "Active Directory Identity Compromise",
    status: "Completed" as const,
    description: "Successfully carried out domain user enumeration, AS-REP roasting, DCSync credential dump, and Pass-the-Hash WinRM administrative control.",
  },
  {
    title: "Linux Host Forensics & Sudo Escapes",
    status: "Completed" as const,
    description: "Extracted encrypted Borg backups from exposed web servers and leveraged command substitution in sudo scripts to obtain root privileges.",
  },
  {
    title: "Enterprise Machine Engagements",
    status: "Active" as const,
    description: "Expanding into advanced enterprise networks, Kerberoasting, and multi-tier Windows domain privilege escalation.",
  },
];

const thmRelatedLinks = [
  {
    title: "Networking Fundamentals: TCP/IP & Protocols",
    category: "Knowledge Base",
    href: "/knowledge",
    type: "knowledge" as const,
  },
  {
    title: "Attacktive Directory CTF Walkthrough",
    category: "Walkthrough",
    href: "/writeups/attacktivedirectory",
    type: "writeup" as const,
  },
  {
    title: "Cyborg CTF Walkthrough",
    category: "Walkthrough",
    href: "/writeups/cyborg",
    type: "writeup" as const,
  },
  {
    title: "Evidence Vault: TryHackMe Artifacts",
    category: "Evidence",
    href: "/evidence?platform=TryHackMe",
    type: "research" as const,
  },
];

const roomLessons: Record<string, { objectives: string[]; methodology: string; lessons: string[] }> = {
  attacktivedirectory: {
    objectives: [
      "Enumerate valid Active Directory usernames using Kerberos UDP port 88 pre-auth probing.",
      "Identify service accounts with DONT_REQ_PREAUTH set and perform AS-REP roasting.",
      "Crack Kerberos hashes offline with John the Ripper to obtain cleartext service credentials.",
      "Enumerate hidden SMB administrative shares and recover backup administrative credentials.",
      "Execute a DRSUAPI DCSync attack using secretsdump.py to dump all domain password hashes.",
      "Obtain elevated interactive administrative access via Evil-WinRM Pass-the-Hash.",
    ],
    methodology:
      "Initial full TCP port scan revealed a Windows Server 2019 Domain Controller (ATTACKTIVEDIREC.spookysec.local). Kerbrute rapidly validated domain usernames against port 88 without generating account lockouts. Impacket GetNPUsers.py retrieved an AS-REP ticket for svc-admin, cracked offline with John the Ripper. Authenticated SMB discovery uncovered a backup share containing base64 credentials for backup@spookysec.local. With directory replication rights, secretsdump.py performed a DCSync against NTDS.dit, providing the Administrator NTLM hash. Evil-WinRM provided remote administrative shell access via Pass-the-Hash.",
    lessons: [
      "Never disable Kerberos pre-authentication (DONT_REQ_PREAUTH) on user accounts unless strictly necessary for legacy compatibility.",
      "Delegate directory replication rights (DS-Replication-Get-Changes) only to legitimate Domain Controllers.",
      "Store domain backup scripts and configuration files in isolated privileged storage rather than standard SMB shares.",
    ],
  },
  cyborg: {
    objectives: [
      "Identify open services and enumerate web directories on an Ubuntu Linux target.",
      "Discover sensitive backup archives and encrypted configuration files exposed via web directory listings.",
      "Crack Squid proxy MD5-crypt hashes using John the Ripper to recover backup passphrase.",
      "Extract and mount an encrypted Borg backup archive to recover user SSH credentials.",
      "Audit sudo permissions and weaponize unsanitized command substitution in a root backup script.",
    ],
    methodology:
      "Nmap scanning identified OpenSSH on port 22 and Apache 2.4.18 on port 80. Directory brute-forcing uncovered /admin and /etc with indexing enabled, revealing a music_archive Borg repository and squid.conf with password hashes. John the Ripper cracked the hash in under 5 seconds. Using the cracked passphrase, Borg extracted the user's home directory from the repository, uncovering plaintext SSH keys for user alex. After SSH login, sudo -l revealed permission to execute /etc/mp3.py as root. By passing shell commands through the script's command substitution syntax, root shell access was established.",
    lessons: [
      "Disable Apache directory indexing (Options -Indexes) across all production and internal web roots.",
      "Avoid storing backup repositories in web-accessible directories even when encrypted.",
      "Audit sudoers configurations to avoid wildcard script execution or command substitution vulnerabilities in helper binaries.",
    ],
  },
};

const thmTools = [
  "Kerbrute",
  "Impacket (GetNPUsers, secretsdump)",
  "Evil-WinRM",
  "John the Ripper",
  "Hashcat",
  "SMBClient",
  "BorgBackup",
  "Nmap",
  "Gobuster",
];

export default function TryHackMeProjectPage() {
  const stats = getTryHackMeStats();

  // Filter genuine TryHackMe evidence from Evidence Vault
  const thmEvidence = allEvidence.filter((e) => e.platform === "TryHackMe");

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-16">
      {/* 1. Project Overview Header */}
      <ProjectHeader
        platform="TryHackMe"
        title="TryHackMe — Machine Exploitation & Active Directory"
        subtitle="Kerberos Pre-Auth Roasting, DCSync Telemetry & Linux PrivEsc"
        description="A specialized penetration testing workspace documenting full compromise narratives across hands-on TryHackMe security rooms. Each machine documents initial reconnaissance, credential harvesting, privilege escalation, flag proofs, and enterprise defensive mitigations."
        status="100% Solved · 5 Flags"
        statusType="completed"
        stats={[
          { label: "Documented Rooms", value: `${stats.completedRooms} / ${stats.totalRooms} Rooms` },
          { label: "Flags Captured", value: `${stats.totalFlags} / ${stats.totalFlags} Flags` },
          { label: "Evidence Artifacts", value: `${thmEvidence.length} Captures` },
          { label: "Focus", value: "Active Directory & PrivEsc" },
        ]}
        repoUrl={tryhackmeProjectMeta.repoUrl}
        parentLink={{ label: "Projects", href: "/#projects" }}
      />

      {/* 2. Technical Methodology */}
      <ProjectMethodology
        title="Technical Methodology & Assessment Phases"
        subtitle="Offensive engineering workflows executed across Kerberos authentication, SMB shares, and backup archives."
        phases={thmPhases}
        toolsUsed={thmTools}
      />

      {/* 3. Individual Room Deep-Dives */}
      <section className="space-y-12">
        <div className="space-y-1 border-b border-[#262626] pb-3">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F5F5F5] font-sans">
            Individual Machine Assessments
          </h2>
          <p className="text-xs text-[#A3A3A3] font-sans">
            Comprehensive breakdown of each completed challenge room, attack path, tools, and defensive takeaways.
          </p>
        </div>

        <div className="space-y-10">
          {tryhackmeRooms.map((room) => {
            const details = roomLessons[room.id];
            const roomEvidence = thmEvidence.filter((e) => e.labSlug === room.id);

            return (
              <article
                key={room.id}
                className="rounded-xl border border-[#262626] bg-[#121212]/40 p-6 sm:p-8 space-y-6"
              >
                {/* Room Title Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#262626] pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="text-[#34D399] font-medium">{room.targetOS}</span>
                      <span className="text-[#525252]">·</span>
                      <span className="text-[#A3A3A3]">{room.difficulty}</span>
                      <span className="text-[#525252]">·</span>
                      <span className="text-[#F5F5F5] font-semibold">{room.flagsCaptured}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-[#F5F5F5] font-sans">
                      {room.title}
                    </h3>
                    <p className="text-xs font-mono text-[#34D399]">
                      {room.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link
                      href={`/writeups/${room.walkthroughSlug}`}
                      className="inline-flex items-center gap-1.5 rounded bg-[#181818] border border-[#262626] px-3.5 py-1.5 text-xs font-mono text-[#34D399] hover:bg-[#202020] transition-colors"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Full Walkthrough</span>
                      <ExternalLink className="h-3 w-3" />
                    </Link>

                    <Link
                      href={`/evidence?search=${encodeURIComponent(room.id)}`}
                      className="inline-flex items-center gap-1.5 rounded bg-[#181818] border border-[#262626] px-3.5 py-1.5 text-xs font-mono text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
                    >
                      <Shield className="h-3 w-3 text-[#34D399]" />
                      <span>{roomEvidence.length} Evidence</span>
                    </Link>
                  </div>
                </div>

                {/* Summary & Methodology */}
                <div className="space-y-3 text-xs font-sans text-[#A3A3A3] leading-relaxed">
                  <p>{room.shortDescription}</p>
                  {details && (
                    <div className="rounded-lg border border-[#262626] bg-[#0c0c0c] p-4 space-y-1">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#34D399] font-semibold block">
                        Technical Attack Narrative &amp; Methodology:
                      </span>
                      <p className="text-xs text-[#D4D4D4] leading-relaxed">
                        {details.methodology}
                      </p>
                    </div>
                  )}
                </div>

                {/* Learning Objectives & Lessons Learned */}
                {details && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    {/* Objectives */}
                    <div className="rounded-lg border border-[#262626] bg-[#0c0c0c] p-4 space-y-2">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#34D399] font-semibold block">
                        Assessed Objectives:
                      </span>
                      <ul className="space-y-1.5 text-xs text-[#A3A3A3] font-sans">
                        {details.objectives.map((obj, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#34D399] shrink-0 mt-0.5" />
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Defensive Lessons */}
                    <div className="rounded-lg border border-[#262626] bg-[#0c0c0c] p-4 space-y-2">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-semibold block">
                        Defensive Hardening Takeaways:
                      </span>
                      <ul className="space-y-1.5 text-xs text-[#A3A3A3] font-sans">
                        {details.lessons.map((les, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-amber-400 font-mono shrink-0">·</span>
                            <span>{les}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Techniques & Tool badges */}
                <div className="pt-2 border-t border-[#1f1f1f] flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="text-[#737373] text-[11px]">Applied Techniques:</span>
                  {room.techniques.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[#090909] px-2 py-0.5 text-[10px] text-[#A3A3A3] border border-[#262626]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Evidence Artifacts Preview for this Room */}
                {roomEvidence.length > 0 && (
                  <div className="pt-3 border-t border-[#1f1f1f] space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#A3A3A3]">
                        Captured Evidence Artifacts ({roomEvidence.length} Total)
                      </span>
                      <Link
                        href={`/evidence?search=${encodeURIComponent(room.id)}`}
                        className="text-[#34D399] hover:underline"
                      >
                        Inspect all {roomEvidence.length} in Evidence Vault &rarr;
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
                      {roomEvidence.slice(0, 6).map((ev) => (
                        <Link
                          key={ev.id}
                          href={`/evidence/${ev.id}`}
                          className="group rounded border border-[#262626] bg-[#090909] overflow-hidden hover:border-[#34D399]/40 transition-colors block"
                        >
                          <div className="relative aspect-video w-full">
                            <Image
                              src={ev.filePath}
                              alt={ev.title}
                              fill
                              sizes="150px"
                              className="object-contain p-0.5 group-hover:scale-105 transition-transform"
                            />
                          </div>
                          <div className="p-1.5 text-[9px] font-mono text-[#A3A3A3] truncate">
                            {ev.title}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Evidence Vault Integration */}
      <ProjectEvidenceGallery
        platformName="TryHackMe"
        evidenceItems={thmEvidence}
        allEvidenceSearchHref="/evidence?platform=TryHackMe"
      />

      {/* 4. Curriculum Objectives & Progress */}
      <ProjectObjectives
        title="TryHackMe Learning Objectives & Milestone Progress"
        subtitle="Competency validation across enterprise identity, Kerberos attack primitives, and Linux forensics."
        objectives={thmObjectives}
      />

      {/* 5. Related Documentation Links */}
      <ProjectRelatedContent
        links={thmRelatedLinks}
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
          <Link
            href="/projects/pentest-garage"
            className="hover:text-[#F5F5F5] transition-colors"
          >
            Pentest Garage Project
          </Link>
          <span className="text-[#333]">·</span>
          <Link
            href="/projects/ine"
            className="inline-flex items-center gap-1.5 text-[#34D399] hover:underline"
          >
            <span>INE Security Hub</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </footer>
    </div>
  );
}
