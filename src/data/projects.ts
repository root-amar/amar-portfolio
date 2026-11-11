import { Project } from "@/types";

export const featuredProjects: Project[] = [
  {
    id: "ine-ejpt",
    title: "INE — eJPT v2 Labs",
    subtitle: "eLearnSecurity Junior Penetration Tester (PTS) Track",
    platform: "INE",
    stats: [
      { label: "Completed Labs", value: "10 / 10 (100%)" },
      { label: "Flags Captured", value: "41 / 41" },
      { label: "Standard", value: "MITRE ATT&CK" },
    ],
    description:
      "Comprehensive hands-on penetration testing across assessment methodologies, network reconnaissance, host-based exploitation, and web application security.",
    tags: ["eJPT v2", "Nmap & Recon", "Host Exploitation", "Web Pentesting", "Metasploit"],
    coverImage: "/images/logos/ejpt-badge.jpg",
    screenshot: "/images/logos/ejpt-badge.jpg",
    logoImage: "/images/logos/ejpt-badge.jpg",
    imageBg: "bg-[#090909]",
    links: {
      primaryText: "View eJPT Labs",
      primaryHref: "/labs?platform=INE",
      secondaryText: "Read Write-up",
      secondaryHref: "/writeups/ejpt-exploitation-ctf-1",
      repoHref: "https://github.com/root-amar/INE",
    },
  },
  {
    id: "pentest-garage",
    title: "Pentest Garage",
    subtitle: "Multi-Domain CTF Challenges & Systems Research",
    platform: "Pentest Garage",
    stats: [
      { label: "Completed", value: "12 Challenges" },
      { label: "Points Earned", value: "2,050+ PTS" },
      { label: "Domains", value: "Web, AI & Linux" },
    ],
    description:
      "Vulnerability root-cause analysis and proof-of-concept exploits covering SSTI, IDOR, command injection, nested archive analysis, and LLM safeguard bypasses.",
    tags: ["OWASP Top 10", "Linux Internals", "SSTI to RCE", "Offensive AI", "Cron PrivEsc"],
    coverImage: "/image/pentest-garage.png",
    screenshot: "/image/pentest-garage.png",
    logoImage: "/images/logos/pentest-garage-ninja.png",
    imageBg: "bg-[#090909]",
    links: {
      primaryText: "Explore Challenges",
      primaryHref: "/labs?platform=Pentest+Garage",
      secondaryText: "Read PrivEsc Write-up",
      secondaryHref: "/writeups/level-26-scheduled-task-privesc",
      repoHref: "https://github.com/root-amar/pentest-garage-walkthroughs",
    },
  },
  {
    id: "tryhackme-cyborg",
    title: "TryHackMe — Cyborg",
    subtitle: "Forensic Extraction & Sudo Injection PrivEsc",
    platform: "TryHackMe",
    stats: [
      { label: "Machine Difficulty", value: "Medium" },
      { label: "Flags Captured", value: "2 / 2 (100%)" },
      { label: "Target OS", value: "Linux" },
    ],
    description:
      "Full compromise narrative starting with Apache directory indexing, Squid password cracking, encrypted Borg backup recovery, and sudo command substitution privilege escalation.",
    tags: ["TryHackMe", "Borg Backup", "Sudo GTFOBins", "John the Ripper", "Linux"],
    coverImage: "/image/tryhackme.png",
    screenshot: "/image/tryhackme.png",
    logoImage: "/images/logos/tryhackme-logo.png",
    imageBg: "bg-white",
    links: {
      primaryText: "Read Full Walkthrough",
      primaryHref: "/writeups/cyborg",
      secondaryText: "Machine Tracker",
      secondaryHref: "/labs?platform=TryHackMe",
      repoHref: "https://github.com/root-amar/tryhackme-walkthroughs",
    },
  },
];
