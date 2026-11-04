import Link from "next/link";
import {
  Shield,
  CheckCircle2,
  ArrowRight,
  GraduationCap,
  Terminal,
  Server,
  Globe,
  Lock,
  FileCode,
} from "lucide-react";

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
  const techStack = [
    {
      category: "Penetration Testing",
      icon: Terminal,
      description: "Exploitation frameworks, vulnerability verification, and password cracking",
      tools: ["Metasploit", "ExploitDB", "MSFvenom", "John the Ripper", "Hashcat"],
    },
    {
      category: "Web Application Security",
      icon: Globe,
      description: "OWASP Top 10 flaw assessment, template injection, and API auditing",
      tools: ["Burp Suite", "SQLmap", "Feroxbuster", "Gobuster", "Nikto", "OWASP Top 10"],
    },
    {
      category: "Network Reconnaissance",
      icon: Server,
      description: "Host discovery, service versioning, protocol auditing, and packet analysis",
      tools: ["Nmap (NSE)", "Wireshark", "Netcat", "Arping", "SMBclient"],
    },
    {
      category: "Linux & Privilege Escalation",
      icon: Lock,
      description: "System internals auditing, cron job analysis, SUID wrappers, and sudo GTFOBins",
      tools: ["Kali Linux", "Linux Internals", "Sudo GTFOBins", "Cron PrivEsc", "LinPEAS"],
    },
    {
      category: "Security Research & Reporting",
      icon: FileCode,
      description: "Quantitative vulnerability scoring, industry framework mapping, and reproducible PoCs",
      tools: ["MITRE ATT&CK®", "CVSS v3.1", "Markdown", "Git & GitHub"],
    },
  ];

  const education = [
    {
      institution: "Kristu Jayanti Deemed to be University, Bangalore",
      qualification: "BSc Computer Science with Electronics",
      period: "2023 – 2026",
      status: "Undergraduate Program",
    },
    {
      institution: "Kendriya Vidyalaya, Kanhangad",
      qualification: "Higher Secondary Education",
      period: "2021 – 2023",
      status: "Senior Secondary",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-14 space-y-16">
      {/* 1. Header & Identity */}
      <div className="space-y-4 border-b border-[#262626] pb-8">
        <div className="flex items-center gap-2 text-xs font-mono text-[#34D399] uppercase tracking-wider">
          <Shield className="h-3.5 w-3.5" />
          <span>Profile &amp; Background</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#F5F5F5]">
          About Amar P.
        </h1>
        <p className="text-lg text-[#34D399] font-mono">
          Ethical Hacker &amp; Security Researcher
        </p>
      </div>

      {/* 2. Personal Introduction */}
      <section className="space-y-6 text-base text-[#A3A3A3] font-sans leading-relaxed">
        <p className="text-lg text-[#F5F5F5] font-normal leading-relaxed">
          &ldquo;I explore vulnerabilities, solve security challenges, and document what I learn through practical penetration testing.&rdquo;
        </p>

        <p>
          I am a cybersecurity student and security researcher with a strong commitment to hands-on, reproducible technical research. Rather than relying on abstract theory or automated point-and-click tools, my approach focuses on deep command-line investigation, manual protocol interaction, source code analysis, and developing verifiable proof-of-concept exploits.
        </p>

        <p>
          Across my research, every completed laboratory and challenge is documented from recon to remediation, including step-by-step terminal syntax, visual evidence, MITRE ATT&amp;CK® technique mappings, and defensive hardening measures.
        </p>
      </section>

      {/* 3. Education Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#262626] pb-3">
          <GraduationCap className="h-4 w-4 text-[#34D399]" />
          <h2 className="text-xl font-bold text-[#F5F5F5]">Education</h2>
        </div>

        <div className="space-y-4">
          {education.map((item, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-[#262626] bg-[#121212]/80 p-5 sm:p-6 transition-colors hover:border-[#34D399]/40"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="text-base font-bold text-[#F5F5F5]">
                  {item.institution}
                </h3>
                <span className="text-xs font-mono text-[#34D399] shrink-0">
                  {item.period}
                </span>
              </div>
              <p className="text-sm text-[#A3A3A3] mt-1 font-sans">
                {item.qualification}
              </p>
              <span className="inline-block mt-2 text-[11px] font-mono text-[#737373]">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Ethical Hacking Tech Stack */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#262626] pb-3">
          <Terminal className="h-4 w-4 text-[#34D399]" />
          <h2 className="text-xl font-bold text-[#F5F5F5]">
            Ethical Hacking Tech Stack
          </h2>
        </div>

        <p className="text-sm text-[#A3A3A3] font-sans leading-relaxed">
          Tools, frameworks, and technologies actively utilized throughout my penetration testing laboratories, CTF walkthroughs, and vulnerability research:
        </p>

        <div className="space-y-4">
          {techStack.map((stack) => {
            const Icon = stack.icon;
            return (
              <div
                key={stack.category}
                className="rounded-lg border border-[#262626] bg-[#121212]/80 p-5 space-y-3 hover:border-[#34D399]/40 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-6 w-6 items-center justify-center rounded border border-[#262626] bg-[#181818] text-[#34D399]">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <h3 className="text-sm font-bold text-[#F5F5F5] font-mono">
                      {stack.category}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-[#737373] font-sans">
                  {stack.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {stack.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded bg-[#181818] border border-[#262626] px-2.5 py-0.5 text-xs font-mono text-[#A3A3A3]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Active Security Research Domains */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#262626] pb-3">
          <Shield className="h-4 w-4 text-[#34D399]" />
          <h2 className="text-xl font-bold text-[#F5F5F5]">
            Security Research Interests
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
          <div className="rounded-lg border border-[#262626] bg-[#121212]/80 p-4 space-y-2">
            <span className="text-[#34D399] font-semibold block">
              Web Application Pentesting
            </span>
            <p className="text-[#A3A3A3] font-sans text-xs leading-relaxed">
              Template injection (Nunjucks/Jinja2), Insecure Direct Object References (IDOR), SQL injection, and validation bypasses.
            </p>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/80 p-4 space-y-2">
            <span className="text-[#34D399] font-semibold block">
              Linux Systems &amp; PrivEsc
            </span>
            <p className="text-[#A3A3A3] font-sans text-xs leading-relaxed">
              Sudoers misconfigurations, cron job hijacking, SUID wrappers, Vim swap forensics, and stream manipulation.
            </p>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/80 p-4 space-y-2">
            <span className="text-[#34D399] font-semibold block">
              Network Service Enumeration
            </span>
            <p className="text-[#A3A3A3] font-sans text-xs leading-relaxed">
              Nmap NSE scripting, SMB protocol auditing, Squid proxy configuration analysis, and SSH credential testing.
            </p>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/80 p-4 space-y-2">
            <span className="text-[#34D399] font-semibold block">
              Offensive AI &amp; LLM Security
            </span>
            <p className="text-[#A3A3A3] font-sans text-xs leading-relaxed">
              System prompt leakage, guardrail override techniques, and WebSocket packet interception for prompt manipulation.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Ethics & Authorization Statement */}
      <section className="space-y-4 rounded-lg border border-[#262626] bg-[#121212]/80 p-6 text-xs font-mono text-[#A3A3A3]">
        <div className="flex items-center gap-2 text-[#F5F5F5] font-semibold">
          <CheckCircle2 className="h-4 w-4 text-[#34D399]" />
          <span>Code of Ethics &amp; Lab Authorization</span>
        </div>
        <p className="font-sans leading-relaxed">
          All testing, vulnerability research, and security evaluations showcased in this portfolio were conducted strictly within authorized CTF and certification laboratory networks provided by INE, Pentest Garage, and TryHackMe.
        </p>
        <p className="font-sans leading-relaxed">
          I do not condone, perform, or support unauthorized testing against systems without explicit written consent.
        </p>
      </section>

      {/* 7. Action Links */}
      <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs border-t border-[#262626]">
        <Link
          href="https://github.com/root-amar"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded border border-[#262626] bg-[#121212] px-4 py-2 text-[#F5F5F5] hover:text-[#34D399] hover:border-[#34D399]/40 transition-colors"
        >
          <GithubIcon className="h-4 w-4" />
          <span>GitHub: @root-amar</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/writeups"
            className="inline-flex items-center gap-1.5 text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors"
          >
            <span>Read Write-ups</span>
            <ArrowRight className="h-3 w-3" />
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
    </div>
  );
}
