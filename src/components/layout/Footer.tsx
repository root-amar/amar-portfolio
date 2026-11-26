import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

function GithubIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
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

export function Footer() {
  return (
    <footer className="border-t border-[#262626] bg-[#090909] text-[#A3A3A3] text-xs font-mono mt-auto">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-[#262626]">
          {/* Identity & Scope */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#F5F5F5]">
              <span className="font-semibold text-sm tracking-tight">Amar P.</span>
              <span className="text-[#525252]">·</span>
              <span className="text-[#34D399] text-xs">Security Research</span>
            </div>
            <p className="text-xs text-[#A3A3A3] leading-relaxed font-sans">
              Penetration Tester & Security Researcher. Documenting offensive security methodology, vulnerability root-cause analysis, and practical penetration testing.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-2">
            <span className="text-[#F5F5F5] uppercase tracking-wider text-xs font-semibold block">
              Navigation
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <Link href="/#projects" className="hover:text-[#34D399] transition-colors">
                Projects
              </Link>
              <Link href="/labs" className="hover:text-[#34D399] transition-colors">
                Lab Tracker
              </Link>
              <Link href="/knowledge" className="hover:text-[#34D399] transition-colors">
                Knowledge Base
              </Link>
              <Link href="/research" className="hover:text-[#34D399] transition-colors">
                Research Journal
              </Link>
              <Link href="/activity" className="hover:text-[#34D399] transition-colors">
                Activity Feed
              </Link>
              <Link href="/evidence" className="hover:text-[#34D399] transition-colors">
                Evidence Vault
              </Link>
              <Link href="/writeups" className="hover:text-[#34D399] transition-colors">
                Write-ups
              </Link>
              <Link href="/about" className="hover:text-[#34D399] transition-colors">
                About Amar P.
              </Link>
              <Link
                href="https://github.com/root-amar"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#34D399] transition-colors inline-flex items-center gap-1"
              >
                GitHub <ArrowUpRight className="h-2.5 w-2.5" />
              </Link>
            </div>
          </div>

          {/* Ethical Disclaimer */}
          <div className="space-y-2">
            <span className="text-[#F5F5F5] uppercase tracking-wider text-xs font-semibold block">
              Code of Ethics
            </span>
            <p className="text-[11px] text-[#A3A3A3] leading-relaxed font-sans">
              All demonstrations, vulnerability proof-of-concepts, and lab evaluations documented in this portfolio were performed in strictly authorized CTF and certification environments (INE, Pentest Garage, TryHackMe).
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#A3A3A3]">
          <div>
            © 2026 Amar P. — All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="https://github.com/root-amar"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#A3A3A3] hover:text-[#34D399] transition-colors"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>@root-amar</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
