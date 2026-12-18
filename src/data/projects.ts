import { Project } from "@/types";
import { getEWPTStats } from "./projects/ine-ewpt";
import { getTryHackMeProject } from "./tryhackme";

const ewptStats = getEWPTStats();

export const featuredProjects: Project[] = [
  {
    id: "attack-path-visualizer",
    title: "Attack Path Visualizer",
    subtitle: "Built by 0XAMAR · Network Discovery & Attack Surface Analysis",
    platform: "0XAMAR",
    stats: [
      { label: "Architecture", value: "100% Client-Side" },
      { label: "Input Format", value: "Nmap XML (-oX)" },
      { label: "Stack", value: "Next.js · React Flow" },
    ],
    description:
      "A client-side network discovery and attack surface analysis application that transforms Nmap XML scan results into interactive network visualizations and evidence-based security assessments.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Flow",
      "Vitest",
      "fast-xml-parser",
    ],
    coverImage: "/image/logo.png",
    screenshot: "/image/logo.png",
    logoImage: "/image/logo.png",
    imageBg: "bg-[#090909]",
    links: {
      primaryText: "View Project Details",
      primaryHref: "/projects/attack-path-visualizer",
      secondaryText: "Live Demo",
      secondaryHref: "https://attack-path-visualizer-steel.vercel.app/",
      repoHref: "https://github.com/root-amar/attack-path-visualizer",
    },
  },
  {
    id: "ine-ejpt",
    title: "INE — eJPT v2 Labs",
    subtitle: "eLearnSecurity Junior Penetration Tester (PTS) Track",
    platform: "INE",
    stats: [
      { label: "Completed Labs", value: "15 / 15 (100%)" },
      { label: "Flags Captured", value: "64 / 64" },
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
      { label: "Completed", value: "13 Challenges" },
      { label: "Points Earned", value: "2,250 PTS" },
      { label: "Domains", value: "Web, AI, Linux & Pwn" },
    ],
    description:
      "Vulnerability root-cause analysis and proof-of-concept exploits covering stack-based buffer overflows, SSTI, IDOR, command injection, nested archive analysis, and LLM safeguard bypasses.",
    tags: ["OWASP Top 10", "Buffer Overflow", "Linux Internals", "SSTI to RCE", "Offensive AI", "Cron PrivEsc"],
    coverImage: "/image/pentest-garage.png",
    screenshot: "/image/pentest-garage.png",
    logoImage: "/images/logos/pentest-garage-ninja.png",
    imageBg: "bg-[#090909]",
    links: {
      primaryText: "View Pentest Garage",
      primaryHref: "/projects/pentest-garage",
      secondaryText: "Filter All Challenges",
      secondaryHref: "/labs?platform=Pentest+Garage",
      repoHref: "https://github.com/root-amar/pentest-garage-walkthroughs",
    },
  },

  // Centralized, unified TryHackMe Parent Project (Groups all rooms)
  getTryHackMeProject(),
  {
    id: "fresh-bite",
    title: "Fresh Bite",
    subtitle: "Food Delivery Website",
    platform: "College Project",
    stats: [
      { label: "Frontend", value: "HTML · CSS" },
      { label: "Backend", value: "PHP · MySQLi" },
      { label: "Database", value: "MySQL (foodhub)" },
    ],
    description:
      "A food delivery web application featuring a landing page, category browsing, menu listings, item detail views, and a checkout interface, backed by a PHP MySQLi connection and a MySQL schema (foodhub) for menu items.",
    tags: ["HTML5", "CSS3", "PHP", "MySQL", "MySQLi", "XAMPP"],
    coverImage: "/image/fresh-bite-logo.png",
    screenshot: "/image/fresh-bite-logo.png",
    logoImage: "/image/fresh-bite-logo.png",
    imageBg: "bg-[#090909]",
    links: {
      primaryText: "View GitHub Repository",
      primaryHref: "https://github.com/root-amar/college-project",
      secondaryText: "Watch Demo Video",
      secondaryHref: "https://github.com/root-amar/college-project/blob/master/video/demo.mp4",
    },
  },
];
