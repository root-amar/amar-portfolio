import { Project } from "@/types";
import { getEWPTStats } from "./projects/ine-ewpt";
import { getTryHackMeProjectCards } from "./tryhackme";

const ewptStats = getEWPTStats();

export const featuredProjects: Project[] = [
  {
    id: "ine-ejpt",
    title: "INE — eJPT v2 Labs",
    subtitle: "eLearnSecurity Junior Penetration Tester (PTS) Track",
    platform: "INE",
    stats: [
      { label: "Completed Labs", value: "14 / 14 (100%)" },
      { label: "Flags Captured", value: "60 / 60" },
      { label: "Standard", value: "MITRE ATT&CK" },
    ],
    description:
      "Comprehensive hands-on penetration testing across assessment methodologies, network reconnaissance, host-based exploitation, and web application security.",
    tags: ["eJPT v2", "Nmap & Recon", "Host Exploitation", "Web Pentesting", "Metasploit"],
    coverImage: "/image/ejpt-v2-badge.png",
    screenshot: "/image/ejpt-v2-badge.png",
    logoImage: "/image/ejpt-v2-badge.png",
    imageBg: "bg-[#090909]",
    links: {
      primaryText: "View eJPT Project",
      primaryHref: "/projects/ine-ejpt",
      secondaryText: "Filter All Labs",
      secondaryHref: "/labs?platform=INE",
      repoHref: "https://github.com/root-amar/INE",
    },
  },
  {
    id: "ine-ewpt",
    title: "INE – eWPT Labs",
    subtitle: "Web Application Penetration Testing",
    platform: "INE",
    stats: [
      { label: "Track", value: "eWPT (WAPT)" },
      { label: "Documented Labs", value: `${ewptStats.completed} Completed` },
      { label: "Curriculum", value: "OWASP & Web Security" },
    ],
    description:
      "A practical web application security testing workspace documenting hands-on labs, vulnerability analysis, exploitation techniques and web penetration testing methodologies through the INE learning platform.",
    tags: ["eWPT", "OWASP Top 10", "Web Pentesting", "SQL Injection", "Burp Suite"],
    coverImage: "/image/eWPT Cybersecurity Shield Badge.png",
    screenshot: "/image/eWPT Cybersecurity Shield Badge.png",
    logoImage: "/image/eWPT Cybersecurity Shield Badge.png",
    imageBg: "bg-[#090909]",
    links: {
      primaryText: "View eWPT Project",
      primaryHref: "/projects/ine-ewpt",
      secondaryText: "Track Overview",
      secondaryHref: "/projects/ine-ewpt#overview",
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

  // Centralized, dynamically derived TryHackMe Room Projects
  ...getTryHackMeProjectCards(),
];
