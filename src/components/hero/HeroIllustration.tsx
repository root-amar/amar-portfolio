import { ShieldCheck, Terminal, Network, Bug, Search, Cpu } from "lucide-react";

export function HeroIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full max-w-md mx-auto select-none rounded-lg border border-[#303030] bg-[#171717] p-5 shadow-2xl font-mono text-xs overflow-hidden"
    >
      {/* Subtle top indicator bar */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#303030] text-[#A3A3A3]">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#303030]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#303030]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#303030]" />
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-[#A3A3A3]">
          <Terminal className="h-3 w-3 text-[#34D399]" />
          <span>amar@sec-research: ~</span>
        </div>
        <div className="text-[10px] text-[#A3A3A3] px-1.5 py-0.5 rounded bg-[#202020] border border-[#303030]">
          TTY1
        </div>
      </div>

      {/* Terminal prompt snippet */}
      <div className="space-y-1.5 text-[11px] text-[#A3A3A3] pb-4">
        <div className="flex items-center gap-2">
          <span className="text-[#34D399] font-semibold">$</span>
          <span className="text-[#F5F5F5]">whoami</span>
        </div>
        <div className="pl-4 text-[#A3A3A3]">
          amar (security-researcher)
        </div>
        <div className="flex items-center gap-2 pt-1">
          <span className="text-[#34D399] font-semibold">$</span>
          <span className="text-[#F5F5F5]">verify-scope --target lab.internal</span>
        </div>
        <div className="pl-4 text-[#34D399]/90 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
          <span>Scope verified: Authorized CTF lab environment</span>
        </div>
      </div>

      {/* Security Architecture Diagram (Inline SVG & Nodes) */}
      <div className="relative pt-4 pb-2 border-t border-[#303030]">
        <div className="relative flex items-center justify-between px-2 py-4">
          {/* Node 1: Recon */}
          <div className="z-10 flex flex-col items-center gap-1.5">
            <div className="flex h-10 w-10 items-center justify-center rounded border border-[#303030] bg-[#202020] text-[#A3A3A3]">
              <Search className="h-4 w-4" />
            </div>
            <span className="text-[10px] text-[#A3A3A3] uppercase tracking-wider">Recon</span>
          </div>

          {/* Connection line 1 */}
          <div className="flex-1 mx-2 h-[1px] bg-[#303030] relative">
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-[#303030]" />
          </div>

          {/* Central Security Shield Node */}
          <div className="z-10 flex flex-col items-center gap-1.5">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-lg border border-[#34D399]/50 bg-[#202020] text-[#34D399]">
              <ShieldCheck className="h-6 w-6 stroke-[1.5]" />
              <div className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#090909] border border-[#34D399]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
              </div>
            </div>
            <span className="text-[10px] text-[#34D399] font-medium uppercase tracking-wider">Audited</span>
          </div>

          {/* Connection line 2 */}
          <div className="flex-1 mx-2 h-[1px] bg-[#303030] relative">
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-[#303030]" />
          </div>

          {/* Node 3: Hardening */}
          <div className="z-10 flex flex-col items-center gap-1.5">
            <div className="flex h-10 w-10 items-center justify-center rounded border border-[#303030] bg-[#202020] text-[#A3A3A3]">
              <Bug className="h-4 w-4" />
            </div>
            <span className="text-[10px] text-[#A3A3A3] uppercase tracking-wider">Remediation</span>
          </div>
        </div>

        {/* Sub-node telemetry footer */}
        <div className="mt-3 flex items-center justify-between px-3 py-2 rounded bg-[#090909] border border-[#303030] text-[10px] text-[#A3A3A3]">
          <div className="flex items-center gap-1.5">
            <Network className="h-3 w-3 text-[#A3A3A3]" />
            <span>MITRE ATT&CK®</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Cpu className="h-3 w-3 text-[#A3A3A3]" />
            <span>CVSS v3.1</span>
          </div>
          <div className="flex items-center gap-1.5 text-[#34D399]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
            <span>100% Verifiable</span>
          </div>
        </div>
      </div>
    </div>
  );
}

