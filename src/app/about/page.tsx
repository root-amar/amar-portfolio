import Link from "next/link";
import { Shield, CheckCircle2, ArrowRight } from "lucide-react";

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>GitHub</title>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export const metadata = {
  title: "About — Amar P.",
  description: "About Amar P., Ethical Hacker & Security Researcher.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 space-y-12">
      {/* Header */}
      <div className="space-y-3 border-b border-[#262626] pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-[#34D399] uppercase tracking-wider">
          <Shield className="h-3.5 w-3.5" />
          <span>Profile & Philosophy</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F5F5]">
          About Amar P.
        </h1>
        <p className="text-base text-[#34D399] font-mono">
          Ethical Hacker & Security Researcher
        </p>
      </div>

      {/* Main Narrative */}
      <section className="space-y-6 text-sm text-[#A3A3A3] font-sans leading-relaxed">
        <p className="text-base text-[#F5F5F5] font-normal leading-relaxed">
          &ldquo;I explore vulnerabilities, solve security challenges, and document what I learn through practical penetration testing.&rdquo;
        </p>

        <p>
          I am a security researcher with a strong commitment to hands-on, reproducible technical research. My work focuses on identifying security weaknesses, analyzing the underlying mechanics that cause them, and evaluating defensive controls to prevent exploitation.
        </p>

        <p>
          Rather than relying on abstract theory or automated point-and-click tools, my approach emphasizes deep command-line investigation, manual protocol interaction, source code analysis, and building verifiable proof-of-concept demonstrations.
        </p>
      </section>

      {/* Methodology & Standards */}
      <section className="space-y-6 rounded-lg border border-[#262626] bg-[#121212] p-6 sm:p-8">
        <h2 className="text-lg font-bold text-[#F5F5F5]">
          Research Methodology & Standards
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-mono">
          <div className="space-y-2 border-l-2 border-[#34D399] pl-3">
            <span className="text-[#F5F5F5] font-semibold block uppercase text-[11px]">
              MITRE ATT&CK® Enterprise
            </span>
            <p className="text-[#A3A3A3] font-sans">
              All offensive activities and attack chains are structured and categorized according to industry-standard tactics (TA) and techniques (T).
            </p>
          </div>

          <div className="space-y-2 border-l-2 border-[#34D399] pl-3">
            <span className="text-[#F5F5F5] font-semibold block uppercase text-[11px]">
              CVSS v3.1 Quantitative Scoring
            </span>
            <p className="text-[#A3A3A3] font-sans">
              Every identified vulnerability is evaluated using the Common Vulnerability Scoring System, supplying precise base scores and vector strings.
            </p>
          </div>

          <div className="space-y-2 border-l-2 border-[#34D399] pl-3">
            <span className="text-[#F5F5F5] font-semibold block uppercase text-[11px]">
              OWASP Top 10 Alignment
            </span>
            <p className="text-[#A3A3A3] font-sans">
              Web application evaluations follow OWASP testing standards, covering SSTI, IDOR, SQLi, command injection, and file upload validation.
            </p>
          </div>

          <div className="space-y-2 border-l-2 border-[#34D399] pl-3">
            <span className="text-[#F5F5F5] font-semibold block uppercase text-[11px]">
              Defensive Hardening
            </span>
            <p className="text-[#A3A3A3] font-sans">
              Every walkthrough pairs exploitation mechanics with side-by-side vulnerable vs secure code implementations to aid defenders and engineers.
            </p>
          </div>
        </div>
      </section>

      {/* Practical Domains */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-[#F5F5F5]">
          Active Research Domains
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
          <div className="rounded border border-[#262626] bg-[#121212] p-4 space-y-2">
            <span className="text-[#34D399] font-semibold">Web Application Pentesting</span>
            <p className="text-[#A3A3A3] font-sans text-xs">
              Template injection (Nunjucks/Jinja2), Insecure Direct Object References (IDOR), SQL injection, and file upload filter bypasses.
            </p>
          </div>

          <div className="rounded border border-[#262626] bg-[#121212] p-4 space-y-2">
            <span className="text-[#34D399] font-semibold">Linux Systems & PrivEsc</span>
            <p className="text-[#A3A3A3] font-sans text-xs">
              Sudoers misconfigurations, cron job hijacking, SUID wrappers, Vim swap forensics, and stream manipulation.
            </p>
          </div>

          <div className="rounded border border-[#262626] bg-[#121212] p-4 space-y-2">
            <span className="text-[#34D399] font-semibold">Network Service Enumeration</span>
            <p className="text-[#A3A3A3] font-sans text-xs">
              Nmap NSE scripting, SMB protocol auditing, Squid proxy configuration analysis, and SSH credential testing.
            </p>
          </div>

          <div className="rounded border border-[#262626] bg-[#121212] p-4 space-y-2">
            <span className="text-[#34D399] font-semibold">Offensive AI & LLM Security</span>
            <p className="text-[#A3A3A3] font-sans text-xs">
              System prompt leakage, guardrail override techniques, and WebSocket packet interception for prompt manipulation.
            </p>
          </div>
        </div>
      </section>

      {/* Ethics & Authorization Statement */}
      <section className="space-y-4 rounded-lg border border-[#262626] bg-[#121212] p-6 text-xs font-mono text-[#A3A3A3]">
        <div className="flex items-center gap-2 text-[#F5F5F5] font-semibold">
          <CheckCircle2 className="h-4 w-4 text-[#34D399]" />
          <span>Code of Ethics & Lab Authorization</span>
        </div>
        <p className="font-sans leading-relaxed">
          All testing, vulnerability research, and security evaluations showcased in this portfolio were conducted strictly within authorized CTF and certification laboratory networks provided by INE, Pentest Garage, and TryHackMe.
        </p>
        <p className="font-sans leading-relaxed">
          I do not condone, perform, or support unauthorized testing against systems without explicit written consent.
        </p>
      </section>

      {/* Profiles & Links */}
      <div className="pt-4 flex items-center justify-between font-mono text-xs">
        <Link
          href="https://github.com/root-amar"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded border border-[#262626] bg-[#121212] px-4 py-2 text-[#F5F5F5] hover:text-[#34D399] hover:border-[#34D399]/40 transition-colors"
        >
          <GithubIcon className="h-4 w-4" />
          <span>GitHub: @root-amar</span>
        </Link>
        <Link
          href="/labs"
          className="inline-flex items-center gap-1.5 text-[#34D399] hover:underline"
        >
          <span>Explore Completed Labs</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
