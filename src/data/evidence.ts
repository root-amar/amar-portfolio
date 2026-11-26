import { EvidenceItem, EvidenceType } from "@/types";
import rawEvidence from "./evidence.json";

export const allEvidence: EvidenceItem[] = rawEvidence as EvidenceItem[];

export function getAllEvidence(): EvidenceItem[] {
  return allEvidence;
}

export function getEvidenceById(id: string): EvidenceItem | undefined {
  return allEvidence.find((e) => e.id === id);
}

export function getEvidenceByLab(labSlug: string): EvidenceItem[] {
  return allEvidence.filter((e) => e.labSlug.toLowerCase() === labSlug.toLowerCase());
}

export function getEvidenceByPlatform(platform: string): EvidenceItem[] {
  if (platform.toLowerCase() === "all") return allEvidence;
  return allEvidence.filter((e) => e.platform.toLowerCase() === platform.toLowerCase());
}

export function getEvidenceStats() {
  const total = allEvidence.length;
  const ineCount = allEvidence.filter((e) => e.platform === "INE").length;
  const pentestGarageCount = allEvidence.filter((e) => e.platform === "Pentest Garage").length;
  const tryhackmeCount = allEvidence.filter((e) => e.platform === "TryHackMe").length;
  const researchCount = allEvidence.filter((e) => e.platform === "Independent Research").length;
  const pcapCount = allEvidence.filter((e) => e.evidenceType === "PCAP").length;
  const textArtifactCount = allEvidence.filter((e) => e.isTextArtifact).length;
  const screenshotCount = allEvidence.filter((e) => !e.isTextArtifact).length;

  // Unique labs represented
  const uniqueLabs = new Set(allEvidence.map((e) => e.labSlug)).size;

  return {
    total,
    ineCount,
    pentestGarageCount,
    tryhackmeCount,
    researchCount,
    pcapCount,
    textArtifactCount,
    screenshotCount,
    uniqueLabs,
  };
}

export function getEvidenceTypes(): ("All" | EvidenceType)[] {
  const types = new Set(allEvidence.map((e) => e.evidenceType));
  return ["All", ...Array.from(types)] as ("All" | EvidenceType)[];
}

export const EVIDENCE_PLATFORMS = [
  "All",
  "INE",
  "Pentest Garage",
  "TryHackMe",
  "Independent Research",
] as const;
