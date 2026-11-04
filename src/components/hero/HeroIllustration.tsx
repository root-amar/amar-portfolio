import { Terminal, CheckCircle2, GitBranch, Cpu } from "lucide-react";

export function HeroIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full max-w-md mx-auto select-none rounded-lg border border-[#262626] bg-[#121212] p-5 shadow-2xl font-mono text-xs overflow-hidden"
    >
      {/* Top window bar */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#262626] text-[#888888]">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#262626]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#262626]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#262626]" />
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-[#A3A3A3]">
          <Terminal className="h-3 w-3 text-[#34D399]" />
          <span>amar@sec-research: ~</span>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-[#34D399] px-2 py-0.5 rounded bg-[#34D399]/10 border border-[#34D399]/30">
          <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
          <span>Active</span>
        </div>
      </div>

      {/* Terminal prompt snippet */}
      <div className="space-y-2 text-[11px] pb-4 border-b border-[#262626]">
        <div className="flex items-center gap-2">
          <span className="text-[#34D399] font-semibold">$</span>
          <span className="text-[#F5F5F5]">sec-status --overview</span>
        </div>
        <div className="text-[#888888] pl-3 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[#A3A3A3]">eJPT v2 Track:</span>
            <span className="text-[#34D399]">8 / 8 Labs (100%)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#A3A3A3]">Pentest Garage:</span>
            <span className="text-[#34D399]">12 Challenges (2,050 PTS)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#A3A3A3]">TryHackMe Machines:</span>
            <span className="text-[#34D399]">Root Compromised</span>
          </div>
        </div>
      </div>

      {/* Verified Skills & Framework Mapping */}
      <div className="pt-4 space-y-3">
        <div className="flex items-center justify-between text-[11px] text-[#888888]">
          <span className="uppercase tracking-wider text-[10px] text-[#737373]">
            Verified Attack Vectors
          </span>
          <span className="text-[10px] text-[#34D399]">CVSS v3.1</span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[10px]">
          <div className="rounded border border-[#262626] bg-[#0c0c0c] p-2 space-y-1">
            <div className="flex items-center gap-1.5 text-[#D4D4D4] font-medium">
              <CheckCircle2 className="h-3 w-3 text-[#34D399]" />
              <span>PrivEsc Vectors</span>
            </div>
            <p className="text-[#737373]">Cron jobs, SUID, sudoers</p>
          </div>

          <div className="rounded border border-[#262626] bg-[#0c0c0c] p-2 space-y-1">
            <div className="flex items-center gap-1.5 text-[#D4D4D4] font-medium">
              <CheckCircle2 className="h-3 w-3 text-[#34D399]" />
              <span>Web Exploitation</span>
            </div>
            <p className="text-[#737373]">SSTI, IDOR, LFI/RCE</p>
          </div>

          <div className="rounded border border-[#262626] bg-[#0c0c0c] p-2 space-y-1">
            <div className="flex items-center gap-1.5 text-[#D4D4D4] font-medium">
              <CheckCircle2 className="h-3 w-3 text-[#34D399]" />
              <span>Recon & Scanning</span>
            </div>
            <p className="text-[#737373]">Nmap NSE, Ferox, Gobuster</p>
          </div>

          <div className="rounded border border-[#262626] bg-[#0c0c0c] p-2 space-y-1">
            <div className="flex items-center gap-1.5 text-[#D4D4D4] font-medium">
              <CheckCircle2 className="h-3 w-3 text-[#34D399]" />
              <span>System Hardening</span>
            </div>
            <p className="text-[#737373]">Root cause & remediation</p>
          </div>
        </div>

        {/* Footer telemetry */}
        <div className="flex items-center justify-between pt-1 text-[10px] text-[#737373]">
          <div className="flex items-center gap-1">
            <GitBranch className="h-3 w-3 text-[#888888]" />
            <span>3 GitHub Repositories</span>
          </div>
          <div className="flex items-center gap-1">
            <Cpu className="h-3 w-3 text-[#888888]" />
            <span>MITRE ATT&amp;CK® Aligned</span>
          </div>
        </div>
      </div>
    </div>
  );
}
