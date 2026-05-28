import Hero from "../components/sections/Hero";
import FeaturedPlugins from "../components/sections/FeaturedPlugins";
import Services from "../components/sections/Services";
import FinalCTA from "../components/sections/FinalCTA";
import { ButtonLink } from "../components/ui/Button";
import { AnimatedSection } from "../components/ui/AnimatedSection";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <div>
      <Hero />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <AnimatedSection>
          <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl md:grid-cols-[1.1fr_0.9fr] md:p-10">
            <div className="space-y-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">
                About me
              </span>
              <h2 className="max-w-2xl text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
                I build Minecraft plugins that are clean to use, easy to configure, and made for real servers.
              </h2>
              <p className="max-w-2xl text-base leading-8 text-slate-700">
                I focus on custom Paper/Spigot systems: minigames, economy tools,
                server utilities, command logic, configs, and gameplay features
                that server owners can actually run and manage.
              </p>
              <ButtonLink
                to="/about"
                variant="secondary"
                size="md"
                className="group !border-slate-900/10 !bg-white/90 !text-slate-950 shadow-lg shadow-slate-400/15 hover:!border-amber-600/35 hover:!bg-[#fffaf0] hover:!text-slate-950"
              >
                Read About Me
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </ButtonLink>
            </div>
            <div className="grid content-center gap-3">
              {[
                "Built BEDFIGHT, VaultSell, and Deathswap",
                "Paper / Spigot plugin development",
                "Config-first delivery and clean messages",
                "Focused on stable server behavior",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#1e2229]/80 p-4 text-sm text-zinc-200"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-amber-300" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </section>

      <Services />

      <FeaturedPlugins />

      <FinalCTA />
    </div>
  );
}
