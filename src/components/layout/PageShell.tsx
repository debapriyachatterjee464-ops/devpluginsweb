import * as React from "react";

export interface PageShellProps {
  children: React.ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#e8dfcf] text-white">
      {/* Background Gradients & Grid Pattern */}
      <div className="pointer-events-none fixed inset-0 -z-10 select-none">
        {/* Emerald radial glow at the top center */}
        <div className="absolute left-1/2 top-0 h-[680px] w-[680px] -translate-x-1/2 rounded-full bg-amber-300/20 blur-[140px]" />

        {/* Cyan radial glow on the right middle */}
        <div className="absolute right-[-10%] top-[25%] h-[520px] w-[520px] rounded-full bg-[#9a6a32]/12 blur-[130px]" />

        {/* Violet radial glow on the left lower-middle */}
        <div className="absolute left-[-10%] top-[60%] h-[500px] w-[500px] rounded-full bg-[#7a5332]/10 blur-[120px]" />

        {/* Emerald radial glow near the footer */}
        <div className="absolute left-[30%] bottom-0 h-[450px] w-[450px] rounded-full bg-amber-700/[0.08] blur-[110px]" />

        {/* Fine pixelated grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(71,50,28,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(71,50,28,0.04)_1px,transparent_1px)] bg-[size:96px_96px] opacity-35" />

        {/* Diagonal noise effect or mask for premium feel */}
        <div className="absolute inset-0 opacity-[0.18] [background-image:radial-gradient(rgba(88,63,39,0.55)_0.7px,transparent_0.7px),radial-gradient(rgba(255,255,255,0.65)_0.6px,transparent_0.6px)] [background-position:0_0,11px_13px] [background-size:18px_18px,22px_22px]" />

        {/* Heritage paper wash */}
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.30),transparent_24%,rgba(117,84,48,0.08)_54%,transparent_76%,rgba(255,255,255,0.18))]" />

        <div className="absolute inset-0 bg-gradient-to-b from-[#f4ecdd]/60 via-[#e8dfcf]/35 to-[#d8ccb8]/75" />
      </div>

      {/* Main content layer */}
      <div className="relative z-10 flex min-h-screen flex-col text-slate-950">
        <main className="flex-grow pt-20 md:pt-24">{children}</main>
      </div>
    </div>
  );
}
