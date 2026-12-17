import { Metadata } from "next";
import Link from "next/link";
import {
  ewptProjectMeta,
  ewptLabs,
  ewptLearningObjectives,
  getEWPTStats,
  getEWPTToolsUsed,
  isObjectiveCompleted,
} from "@/data/projects/ine-ewpt";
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
  title: "INE – eWPT Labs — Web Application Penetration Testing — Amar P.",
  description:
    "Practical web application penetration testing workspace documenting hands-on labs, vulnerability analysis, and exploitation techniques across the INE eWPT certification path.",
  path: "/projects/ine-ewpt",
});

const ewptPhases = [
  {
    title: "Web Reconnaissance & Attack Surface Fingerprinting",
    count: "Active Lab Track",
    description:
      "Methodical passive and active footprinting, DNS AXFR zone transfers, robots.txt and sitemap audits, Nikto vulnerability scanning, and offline client-side JavaScript mirroring to identify hidden endpoints.",
    techniques: ["DNS Zone Transfers (AXFR)", "Robots & Sitemap Auditing", "Nikto Scanning", "Offline JS Source Parsing", "Server Header Fingerprinting"],
    tools: ["dig", "nikto", "curl", "gobuster"],
  },
  {
    title: "Authentication & Authorization Testing",
    count: "Active Lab Track",
    description:
      "Auditing authentication workflows, session fixation, token handling, cookie entropy, and role-based access control (RBAC) boundaries across multi-tier web applications.",
    techniques: ["Session Hijacking Analysis", "Cookie Manipulation", "Horizontal IDOR Testing", "Privilege Boundary Validation"],
    tools: ["Burp Suite Repeater", "Caido", "Hydra"],
  },
  {
    title: "Input Validation, Injections & API Security",
    count: "Active Lab Track",
    description:
      "Rigorous boundary fuzzing for SQL/SQLite injection, Cross-Site Scripting (XSS), Local File Inclusion (LFI), Server-Side Template Injection (SSTI), and arbitrary REST API verb manipulation (e.g. unauthorized DELETE).",
    techniques: ["SQLite Blind Injection", "REST API Verb Fuzzing", "Hidden Endpoint Directory Fuzzing", "Sensitive Backup File Discovery"],
    tools: ["sqlmap", "ffuf", "Burp Intruder", "curl"],
  },
];

const ewptRelatedLinks = [
  {
    title: "Web Application Security: OWASP Top 10 & Injection Vectors",
    category: "Knowledge Base",
    href: "/knowledge",
    type: "knowledge" as const,
  },
  {
    title: "Introduction to Web Application Security Testing CTF 1",
    category: "Walkthrough",
    href: "/writeups/ine-introduction-to-web-application-security-testing",
    type: "writeup" as const,
  },
  {
    title: "Web Fingerprinting & Enumeration CTF 1",
    category: "Walkthrough",
    href: "/writeups/ine-web-fingerprinting-and-enumeration",
    type: "writeup" as const,
  },
  {
    title: "Security Research Journal: Investigation Log",
    category: "Research",
    href: "/research",
    type: "research" as const,
  },
];

export default function EWPTProjectPage() {
  const stats = getEWPTStats(ewptLabs);
  const toolsUsed = getEWPTToolsUsed(ewptLabs);
  const ewptLabItems = allLabs.filter(
    (lab) => lab.platform === "INE" && lab.id.startsWith("ine-ewpt")
  );

  // Filter genuine eWPT evidence items from the Evidence Vault
  const ewptEvidence = allEvidence.filter(
    (e) =>
      e.labSlug.startsWith("ine-ewpt") ||
      e.labSlug.includes("web-fingerprinting") ||
      e.labSlug.includes("introduction-to-web")
  );

  const objectives = ewptLearningObjectives.map((obj) => ({
    title: obj.title,
    status: isObjectiveCompleted(obj, ewptLabs)
      ? ("Completed" as const)
      : ("Active" as const),
    description: obj.description,
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-16">
      {/* 1. Project Overview Header */}
      <ProjectHeader
        platform="INE Security"
        title="INE — eWPT Practical Web Labs"
        subtitle="eLearnSecurity Web Application Penetration Tester (WAPT) Track"
        description="A specialized offensive web security workspace focused on finding, exploiting, and validating vulnerabilities across modern client-server architectures, REST APIs, and database backends."
        status="Active Practice Track"
        statusType="active"
        stats={[
          { label: "Documented Labs", value: `${stats.completed} Labs Solved` },
          { label: "Flags Captured", value: "13 Flags (Verified)" },
          { label: "Evidence Artifacts", value: `${ewptEvidence.length} Captures` },
          { label: "Methodology", value: "OWASP Top 10 & NIST" },
        ]}
        repoUrl={ewptProjectMeta.sourceRepo}
        parentLink={{ label: "INE Tracks", href: "/projects/ine" }}
      />

      {/* 2. Technical Methodology */}
      <ProjectMethodology
        title="Web Application Pentesting Methodology"
        subtitle="Methodical assessment phases covering discovery, authentication auditing, and input validation subversion."
        phases={ewptPhases}
        toolsUsed={toolsUsed}
      />

      {/* 3. Completed Practical Laboratories */}
      <ProjectLabList
        title="Completed Practical Web Laboratories"
        subtitle="Verifiable hands-on CTF walkthroughs documenting SQLite injections, REST verb abuses, and DNS zone transfers."
        labs={ewptLabItems}
      />

      {/* 4. Evidence Vault Integration */}
      <ProjectEvidenceGallery
        platformName="INE"
        evidenceItems={ewptEvidence}
        allEvidenceSearchHref="/evidence?search=web"
      />

      {/* 5. Curriculum Objectives & Progress */}
      <ProjectObjectives
        title="eWPT Curriculum Competencies & Active Progression"
        subtitle="Structured mapping of verified web exploitation techniques and active study milestones."
        objectives={objectives}
      />

      {/* 6. Related Documentation Links */}
      <ProjectRelatedContent
        links={ewptRelatedLinks}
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
            href="/projects/ine-ejpt"
            className="inline-flex items-center gap-1.5 text-[#34D399] hover:underline"
          >
            <span>INE – eJPT v2 Track</span>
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
