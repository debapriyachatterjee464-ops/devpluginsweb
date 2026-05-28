import { useState } from "react";
import { MessageSquare, Check, Copy } from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { siteConfig } from "../../lib/constants";
import { copyText } from "../../lib/clipboard";

export default function DiscordCard() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyText(siteConfig.discordUsername);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Card className="relative overflow-hidden border border-white/10 bg-[#1f242c] p-6 space-y-6 group">
      {/* Glow effect */}
      <div className="absolute top-0 right-0 h-24 w-24 -mr-6 -mt-6 rounded-full bg-amber-500/[0.02] group-hover:bg-amber-500/[0.05] blur-lg transition-colors" />

      <div className="flex items-center gap-4">
        <div className="rounded-xl border border-white/5 bg-white/[0.04] p-3 flex items-center justify-center shrink-0">
          <MessageSquare className="h-5 w-5 text-amber-400" />
        </div>
        <div>
          <h3 className="text-base font-bold text-white tracking-wide">Prefer Discord?</h3>
          <p className="text-xs text-zinc-300">Direct instant messaging</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-xl border border-white/5 bg-slate-950/80 p-3.5 flex items-center justify-between font-mono text-sm">
          <span className="text-white">{siteConfig.discordUsername}</span>
          <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-400/5 px-2 py-0.5 rounded border border-amber-400/10">
            Active
          </span>
        </div>

        <Button variant="secondary" fullWidth size="md" onClick={handleCopy}>
          {copied ? (
            <>
              <Check className="mr-2 h-4 w-4 text-amber-400" />
              Copied Username!
            </>
          ) : (
            <>
              <Copy className="mr-2 h-4 w-4" />
              Copy Discord Tag
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}
