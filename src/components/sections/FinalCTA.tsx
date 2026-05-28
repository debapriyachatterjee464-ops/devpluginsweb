import { useState } from "react";
import { MessageSquare, ArrowRight, Check } from "lucide-react";
import { Card } from "../ui/Card";
import { Button, ButtonLink } from "../ui/Button";
import { siteConfig } from "../../lib/constants";
import { copyText } from "../../lib/clipboard";
import { AnimatedSection } from "../ui/AnimatedSection";

export default function FinalCTA() {
  const [copied, setCopied] = useState(false);

  const handleCopyDiscord = async () => {
    const ok = await copyText(siteConfig.discordUsername);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
      <AnimatedSection>
        <Card className="relative overflow-hidden border border-white/10 bg-gradient-to-br from-white/[0.08] to-[#1a1f26] p-10 text-center shadow-2xl md:p-16">
          <div className="absolute left-1/2 top-1/2 -z-10 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/[0.04] blur-[80px]" />

          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/5 bg-white/[0.04] text-amber-400">
            <MessageSquare className="h-6 w-6" />
          </div>

          <div className="mt-8 space-y-4">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
              Have a plugin idea for your server?
            </h2>
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-zinc-300 md:text-base">
              Send the project details, server version, budget range, and what
              you want the plugin to do. I will review the scope and reply with
              next steps.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 pt-8 sm:flex-row">
            <ButtonLink
              to="/contact"
              variant="primary"
              size="lg"
              className="w-full group sm:w-auto"
            >
              Start a Project
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </ButtonLink>

            <Button
              variant="secondary"
              size="lg"
              className="w-full min-w-[200px] sm:w-auto"
              onClick={handleCopyDiscord}
            >
              {copied ? (
                <>
                  <Check className="mr-2 h-4 w-4 text-amber-400" />
                  Copied Discord
                </>
              ) : (
                "Add Me on Discord"
              )}
            </Button>
          </div>
        </Card>
      </AnimatedSection>
    </section>
  );
}
