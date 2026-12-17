import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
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

export const metadata = buildPageMetadata({
  title: "About — Amar P.",
  description:
    "About Amar P. (root-amar / 0XAMAR), Penetration Tester & Security Researcher — education, technical tool stack, and security research focus.",
  path: "/about",
});

export default function AboutPage() {
  const techStack = [
    {
      category: "Penetration Testing",
      icon: Terminal,
      description: "Exploitation frameworks, payload delivery, credential attacks, and authentication testing",
      tools: [
        "Metasploit Framework",
        "MSFvenom",
        "Exploit-DB / Searchsploit",
        "THC-Hydra",
        "John the Ripper",
        "Cadaver (WebDAV)",
        "DAVTest",
      ],
    },
    {
      category: "Web Application Security",
      icon: Globe,
      description: "OWASP Top 10 vulnerabilities, server-side template injection, API security, and directory enumeration",
      tools: [
        "Burp Suite",
        "SQLmap",
        "DIRB",
        "Gobuster",
        "Feroxbuster",
        "Nikto",
        "OWASP Top 10",
        "Wappalyzer",
      ],
    },
    {
      category: "Network Reconnaissance",
      icon: Server,
      description: "Host discovery, port scanning, service versioning, protocol auditing, and packet analysis",
      tools: [
        "Nmap (NSE Scripts)",
        "Wireshark",
        "Netcat",
        "Arping",
        "SMBclient",
        "RPCclient",
        "Enum4linux",
      ],
    },
    {
      category: "Linux and Privilege Escalation",
      icon: Lock,
      description: "Linux internals, SUID path hijacking, sudoers misconfigurations, cron job analysis, and swap forensics",
      tools: [
        "Kali Linux",
        "LinPEAS",
        "Sudo GTFOBins",
        "SUID Binaries",
        "Cron Auditing",
        "GNU Strings",
        "Bash Scripting",
      ],
    },
    {
      category: "Security Research and Reporting",
      icon: FileCode,
      description: "Vulnerability risk quantification, enterprise threat mapping, and reproducible documentation",
      tools: [
        "MITRE ATT&CK® Enterprise",
        "CVSS v3.1 Scoring",
        "NIST SP 800-115",
        "Markdown",
        "Git & GitHub",
      ],
    },
  ];

  const education = [
    {
      institution: "Kristu Jayanti Deemed to be University, Bangalore",
      qualification: "BSc Computer Science with Electronics",
      period: "2023–2026",
      status: "Undergraduate Program",
    },
    {
      institution: "Kendriya Vidyalaya, Kanhangad",
      qualification: "Higher Secondary Education",
      period: "2021–2023",
      status: "Higher Secondary",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-14 space-y-16">
      {/* 1. Header & Identity */}
      <div className="space-y-4 border-b border-[#262626] pb-8">
        <div className="text-xs font-mono uppercase tracking-widest text-[#34D399]">
          Profile &amp; Background
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#F5F5F5]">
          About Amar P.
        </h1>
        <p className="text-lg text-[#A3A3A3] font-mono">
          Penetration Tester &amp; Security Researcher
        </p>
      </div>

      {/* 2. Personal Introduction & Research Philosophy */}
      <section className="space-y-5 text-base text-[#A3A3A3] font-sans leading-relaxed">
        <p className="text-lg sm:text-xl text-[#F5F5F5] font-normal leading-relaxed">
          &ldquo;I explore vulnerabilities, solve security challenges, and document what I learn through practical penetration testing.&rdquo;
        </p>

        <p>
          I am a cybersecurity student and security researcher with a strong commitment to practical, reproducible research. Rather than relying on abstract theory or automated point-and-click scanners, my approach focuses on deep command-line investigation, manual protocol interaction, source code analysis, and developing verifiable proof-of-concept exploits.
        </p>

        <p>
          Across all my research, every completed laboratory and challenge is documented from reconnaissance to remediation, including step-by-step terminal syntax, visual evidence, MITRE ATT&amp;CK® technique alignments, CVSS v3.1 scoring, and defensive hardening configurations.
        </p>
      </section>

      {/* 3. Education Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#262626] pb-3">
          <GraduationCap className="h-4 w-4 text-[#34D399]" />
          <h2 className="text-xl font-bold text-[#F5F5F5] tracking-tight">Education</h2>
        </div>

        <div className="space-y-4">
          {education.map((item, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-[#262626] bg-[#121212]/70 p-5 sm:p-6 transition-colors hover:border-[#34D399]/40"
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

      {/* 4. Dedicated Ethical Hacking Tech Stack */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#262626] pb-3">
          <Terminal className="h-4 w-4 text-[#34D399]" />
          <h2 className="text-xl font-bold text-[#F5F5F5] tracking-tight">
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
                className="rounded-lg border border-[#262626] bg-[#121212]/70 p-5 space-y-3 hover:border-[#34D399]/40 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-6 w-6 items-center justify-center rounded border border-[#262626] bg-[#171717] text-[#34D399]">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <h3 className="text-sm font-bold text-[#F5F5F5] font-mono">
                    {stack.category}
                  </h3>
                </div>

                <p className="text-xs text-[#737373] font-sans">
                  {stack.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {stack.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded bg-[#171717] border border-[#262626] px-2.5 py-0.5 text-xs font-mono text-[#A3A3A3]"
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

      {/* 5. Security Research Interests */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-[#262626] pb-3">
          <Shield className="h-4 w-4 text-[#34D399]" />
          <h2 className="text-xl font-bold text-[#F5F5F5] tracking-tight">
            Security Research Interests
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
          <div className="rounded-lg border border-[#262626] bg-[#121212]/70 p-4 space-y-2">
            <span className="text-[#34D399] font-semibold block">
              Web Application Security
            </span>
            <p className="text-[#A3A3A3] font-sans text-xs leading-relaxed">
              SSTI, IDOR, SQL injection, authentication vulnerabilities, access-control testing and application security analysis.
            </p>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/70 p-4 space-y-2">
            <span className="text-[#34D399] font-semibold block">
              Linux Security
            </span>
            <p className="text-[#A3A3A3] font-sans text-xs leading-relaxed">
              Linux internals, file permissions, sudo misconfigurations, SUID/SGID and privilege escalation.
            </p>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/70 p-4 space-y-2">
            <span className="text-[#34D399] font-semibold block">
              Network Security
            </span>
            <p className="text-[#A3A3A3] font-sans text-xs leading-relaxed">
              Network reconnaissance, service enumeration, protocol analysis and authorized network exploitation.
            </p>
          </div>

          <div className="rounded-lg border border-[#262626] bg-[#121212]/70 p-4 space-y-2">
            <span className="text-[#34D399] font-semibold block">
              Security Research
            </span>
            <p className="text-[#A3A3A3] font-sans text-xs leading-relaxed">
              Vulnerability investigation, reproducible testing, technical documentation, risk assessment and remediation.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Ethics & Authorization Statement */}
      <section className="space-y-4 rounded-lg border border-[#262626] bg-[#121212]/70 p-6 text-xs font-mono text-[#A3A3A3]">
        <div className="flex items-center gap-2 text-[#F5F5F5] font-semibold">
          <CheckCircle2 className="h-4 w-4 text-[#34D399]" />
          <span>Code of Ethics &amp; Lab Authorization</span>
        </div>
        <p className="font-sans leading-relaxed">
          All testing, vulnerability research, and security evaluations showcased in this portfolio were conducted strictly within authorized CTF and certification laboratory networks provided by INE, Pentest Garage, and TryHackMe.
        </p>
        <p className="font-sans leading-relaxed">
          I do not condone, perform, or support unauthorized testing against systems without explicit written consent from system owners.
        </p>
      </section>

      {/* 7. Action Links */}
      <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs border-t border-[#262626]">
        <a
          href="https://github.com/root-amar"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded border border-[#262626] bg-[#121212] px-4 py-2 text-[#F5F5F5] hover:text-[#34D399] hover:border-[#34D399]/40 transition-colors"
        >
          <GithubIcon className="h-4 w-4" />
          <span>GitHub: @root-amar</span>
        </a>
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
