export interface ProjectRoomPreview {
  id: string;
  title: string;
  difficulty: string;
  flags: string;
  slug: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  platform: "INE" | "Pentest Garage" | "TryHackMe" | "0XAMAR" | "College Project";
  stats: {
    label: string;
    value: string;
  }[];
  description: string;
  tags: string[];
  coverImage: string;
  screenshot?: string;
  logoImage?: string;
  imageBg?: string;
  rooms?: ProjectRoomPreview[];
  links: {
    primaryText: string;
    primaryHref: string;
    secondaryText?: string;
    secondaryHref?: string;
    repoHref?: string;
    roomHref?: string;
  };
}

export interface TryHackMeRoom {
  id: string;
  title: string;
  subtitle: string;
  platform: "TryHackMe";
  difficulty: "Easy" | "Medium" | "Hard" | "Insane";
  targetOS: string;
  shortDescription: string;
  tags: string[];
  techniques: string[];
  status: "Completed" | "In Progress";
  flagsCaptured: string;
  flagsCount: number;
  date: string;
  walkthroughSlug: string;
  githubUrl: string;
  roomUrl: string;
  image: string;
  logoImage?: string;
}

export interface LabItem {
  id: string;
  name: string;
  platform: "INE" | "Pentest Garage" | "TryHackMe";
  trackOrCategory: string;
  difficulty: "Easy" | "Medium" | "Hard" | "Insane";
  status: "Completed" | "In Progress";
  flagsOrPoints: string;
  date: string;
  writeupSlug?: string;
  techniques: string[];
}

export interface KnowledgeItem {
  id: string;
  domain: string;
  title: string;
  summary: string;
  tags: string[];
  keyTools: string[];
  content: string[];
  status: "Published Starter" | "Research In Progress" | "Demonstrated in Labs";
}

export interface WriteupSection {
  title: string;
  content: string;
  codeBlocks?: {
    language: string;
    code: string;
    caption?: string;
  }[];
  images?: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export interface Writeup {
  slug: string;
  title: string;
  subtitle: string;
  platform: "INE" | "Pentest Garage" | "TryHackMe";
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
  targetOS: "Linux" | "Windows" | "Web / Multi";
  targetIP?: string;
  date: string;
  flagsCaptured: string;
  summary: string;
  mitreAttack: {
    tactic: string;
    techniqueId: string;
    techniqueName: string;
  }[];
  cvss: {
    score: number;
    severity: "Low" | "Medium" | "High" | "Critical";
    vector: string;
  };
  sections: WriteupSection[];
  remediation: {
    vulnerableCodeOrConfig: string;
    remediatedCodeOrConfig: string;
    explanation: string;
  };
}

export interface WalkthroughHeading {
  level: number;
  title: string;
  id: string;
}

export interface WalkthroughMitre {
  tactic: string;
  techniqueId: string;
  techniqueName: string;
}

export interface WalkthroughCvss {
  finding: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  score: number;
  vector: string;
}

export interface WalkthroughItem {
  slug: string;
  title: string;
  platform: "INE" | "Pentest Garage" | "TryHackMe";
  category: string;
  difficulty: string;
  targetOS: string;
  targetIP: string | null;
  date: string;
  flagsCaptured: string;
  summary: string;
  githubFileUrl: string;
  repoName: string;
  headings: WalkthroughHeading[];
  mitreAttack: WalkthroughMitre[];
  cvss: WalkthroughCvss | null;
  searchBody: string;
}

export type ResearchStatus = "Ongoing" | "Completed" | "Archived";

export interface ResearchEntry {
  title: string;
  slug: string;
  description: string;
  date: string; // e.g. "2026-11"
  category: string;
  tools: string[];
  tags: string[];
  status: ResearchStatus;
  objective?: string;
  environment?: string;
  findingsSummary?: string;
  relatedResearchSlugs?: string[];
  relatedWriteupSlugs?: string[];
  relatedKnowledgeSlugs?: string[];
  contentFile?: string;
}

export type EvidenceType =
  | "Screenshot"
  | "Terminal Output"
  | "Nmap Scan"
  | "Enumeration"
  | "Configuration"
  | "Log"
  | "PCAP"
  | "Technical Note"
  | "Artifact";

export interface EvidenceItem {
  id: string;
  title: string;
  description: string;
  platform: "INE" | "TryHackMe" | "Pentest Garage" | "Independent Research";
  relatedLab: string;
  labSlug: string;
  evidenceType: EvidenceType;
  date?: string;
  tags: string[];
  filePath: string;
  relatedWalkthroughUrl?: string;
  relatedResearchUrl?: string;
  aspectRatio?: string;
  isTextArtifact?: boolean;
  rawContent?: string;
}

export type ActivityType =
  | "lab_completed"
  | "challenge_completed"
  | "walkthrough_published"
  | "research_published"
  | "evidence_added"
  | "track_updated";

export type ActivityPlatform =
  | "INE"
  | "TryHackMe"
  | "Pentest Garage"
  | "Independent Research";

export interface LabActivity {
  id: string;
  title: string;
  description: string;
  platform: ActivityPlatform;
  type: ActivityType;
  date: string | null;
  displayDate: string;
  projectUrl: string;
  actionUrl?: string;
  actionLabel?: string;
  metadata?: {
    difficulty?: string;
    flagsOrPoints?: string;
    artifactsCount?: number;
    category?: string;
  };
}


