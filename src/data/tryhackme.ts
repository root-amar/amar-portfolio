import { LabItem, Project, TryHackMeRoom } from "@/types";

export type { TryHackMeRoom };

export const tryhackmeProjectMeta = {
  title: "TryHackMe — CTF & System Penetration Testing",
  subtitle: "Active Directory, Network Exploitation & System Privilege Escalation",
  platform: "TryHackMe" as const,
  description:
    "Hands-on machine exploitation, vulnerability assessments, and privilege escalation methodologies developed across TryHackMe security labs and practice machines.",
  repoUrl: "https://github.com/root-amar/tryhackme-walkthroughs",
  coverImage: "/image/tryhackme-logo.png",
};

/**
 * Centralized, typed TryHackMe room inventory.
 * Serves as the single source of truth for the homepage featured projects,
 * the TryHackMe project page, and the lab tracker.
 */
export const tryhackmeRooms: TryHackMeRoom[] = [
  {
    id: "attacktivedirectory",
    title: "Attacktive Directory",
    subtitle: "Active Directory Kerberos & DCSync Exploitation",
    platform: "TryHackMe",
    difficulty: "Medium",
    targetOS: "Windows Server 2019",
    shortDescription:
      "End-to-end Windows Active Directory compromise: Kerberos pre-authentication enumeration, AS-REP roasting, SMB share credential recovery, DRSUAPI NTDS.dit DCSync dump, and Pass-the-Hash Evil-WinRM access.",
    tags: ["TryHackMe", "Active Directory", "Kerbrute", "AS-REP Roasting", "DCSync", "Evil-WinRM"],
    techniques: [
      "Kerbrute User Enumeration",
      "AS-REP Roasting (GetNPUsers.py)",
      "John the Ripper Hash Cracking",
      "SMB Backup Share Enumeration",
      "DCSync NTDS.dit Dump (secretsdump.py)",
      "Evil-WinRM Pass-the-Hash",
    ],
    status: "Completed",
    flagsCaptured: "3 / 3 Flags",
    flagsCount: 3,
    date: "2026-11",
    walkthroughSlug: "attacktivedirectory",
    githubUrl: "https://github.com/root-amar/tryhackme-walkthroughs/tree/main/attacktivedirectory",
    roomUrl: "https://tryhackme.com/room/attacktivedirectory",
    image: "/image/tryhackme-logo.png",
    logoImage: "/image/tryhackme-logo.png",
  },
  {
    id: "cyborg",
    title: "Cyborg",
    subtitle: "Forensic Extraction & Sudo Injection PrivEsc",
    platform: "TryHackMe",
    difficulty: "Medium",
    targetOS: "Ubuntu Linux",
    shortDescription:
      "Full compromise narrative starting with Apache directory indexing, Squid password cracking, encrypted Borg backup recovery, and sudo command substitution privilege escalation.",
    tags: ["TryHackMe", "Borg Backup", "Sudo GTFOBins", "John the Ripper", "Linux"],
    techniques: [
      "Apache Directory Indexing",
      "Squid Proxy md5crypt Cracking",
      "Borg Backup Extraction",
      "Sudo Script Injection",
    ],
    status: "Completed",
    flagsCaptured: "2 / 2 Flags",
    flagsCount: 2,
    date: "2026-10",
    walkthroughSlug: "cyborg",
    githubUrl: "https://github.com/root-amar/tryhackme-walkthroughs/tree/main/cyborg",
    roomUrl: "https://tryhackme.com/room/cyborg",
    image: "/image/tryhackme-logo.png",
    logoImage: "/image/tryhackme-logo.png",
  },
];

/**
 * Returns aggregate metrics calculated strictly from verified TryHackMe room data.
 */
export function getTryHackMeStats() {
  const totalRooms = tryhackmeRooms.length;
  const completedRooms = tryhackmeRooms.filter((r) => r.status === "Completed").length;
  const totalFlags = tryhackmeRooms.reduce((acc, r) => acc + r.flagsCount, 0);
  const availableWalkthroughs = tryhackmeRooms.filter((r) => !!r.walkthroughSlug).length;

  return {
    totalRooms,
    completedRooms,
    totalFlags,
    availableWalkthroughs,
  };
}

/**
 * Transforms centralized TryHackMe rooms into LabItems for the central LabTracker.
 */
export function getTryHackMeLabItems(): LabItem[] {
  return tryhackmeRooms.map((room) => ({
    id: `thm-${room.id}`,
    name: room.title,
    platform: "TryHackMe" as const,
    trackOrCategory: room.id === "attacktivedirectory" ? "Active Directory" : "Machine Exploitation",
    difficulty: room.difficulty,
    status: room.status,
    flagsOrPoints: room.flagsCaptured,
    date: room.date,
    writeupSlug: room.walkthroughSlug,
    techniques: room.techniques,
  }));
}

/**
 * Generates the unified, single TryHackMe parent project card for the homepage.
 * Groups all completed TryHackMe rooms under one parent section.
 */
export function getTryHackMeProject(): Project {
  const stats = getTryHackMeStats();
  return {
    id: "tryhackme",
    title: "TryHackMe — CTF & Practice Rooms",
    subtitle: "Active Directory, Network Exploitation & System Privilege Escalation",
    platform: "TryHackMe" as const,
    stats: [
      { label: "Completed Rooms", value: `${stats.completedRooms} / ${stats.totalRooms} (100%)` },
      { label: "Flags Captured", value: `${stats.totalFlags} / ${stats.totalFlags}` },
      { label: "Target OS", value: "Windows & Linux" },
    ],
    description:
      "A practical offensive security workspace documenting hands-on machine compromises, vulnerability analyses, and privilege escalation methodologies across TryHackMe labs.",
    tags: ["TryHackMe", "Active Directory", "Kerberos", "Linux PrivEsc", "Borg Forensics", "Sudo GTFOBins"],
    coverImage: "/image/tryhackme-logo.png",
    screenshot: "/image/tryhackme-logo.png",
    logoImage: "/image/tryhackme-logo.png",
    imageBg: "bg-[#090909]",
    rooms: tryhackmeRooms.map((r) => ({
      id: r.id,
      title: r.title,
      difficulty: r.difficulty,
      flags: r.flagsCaptured,
      slug: r.walkthroughSlug,
    })),
    links: {
      primaryText: "View TryHackMe Project",
      primaryHref: "/projects/tryhackme",
      secondaryText: "Filter All Labs",
      secondaryHref: "/labs?platform=TryHackMe",
      repoHref: "https://github.com/root-amar/tryhackme-walkthroughs",
    },
  };
}

/**
 * Transforms centralized TryHackMe rooms into Project cards for homepage showcase.
 */
export function getTryHackMeProjectCards(): Project[] {
  return tryhackmeRooms.map((room) => ({
    id: `tryhackme-${room.id}`,
    title: `TryHackMe — ${room.title}`,
    subtitle: room.subtitle,
    platform: "TryHackMe" as const,
    stats: [
      { label: "Machine Difficulty", value: room.difficulty },
      { label: "Flags Captured", value: `${room.flagsCaptured} (100%)` },
      { label: "Target OS", value: room.targetOS.includes("Windows") ? "Windows Server" : "Linux" },
    ],
    description: room.shortDescription,
    tags: room.tags,
    coverImage: room.image,
    screenshot: room.image,
    logoImage: room.logoImage || "/image/tryhackme-logo.png",
    imageBg: "bg-[#090909]",
    links: {
      primaryText: "Read Full Walkthrough",
      primaryHref: `/writeups/${room.walkthroughSlug}`,
      secondaryText: "Track Overview",
      secondaryHref: "/projects/tryhackme",
      repoHref: room.githubUrl,
      roomHref: room.roomUrl,
    },
  }));
}
