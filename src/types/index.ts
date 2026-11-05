export interface Project {
  id: string;
  title: string;
  subtitle: string;
  platform: "INE" | "Pentest Garage" | "TryHackMe";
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
  links: {
    primaryText: string;
    primaryHref: string;
    secondaryText?: string;
    secondaryHref?: string;
    repoHref?: string;
  };
}

export interface LabItem {
  id: string;
  name: string;
  platform: "INE" | "Pentest Garage" | "TryHackMe";
  trackOrCategory: string;
  difficulty: "Easy" | "Medium" | "Hard";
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
  status: "Published Starter" | "Research In Progress";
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

