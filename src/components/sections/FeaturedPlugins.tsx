import { motion, Variants } from "framer-motion";
import { AlertCircle, Download, Sparkles } from "lucide-react";
import { plugins } from "../../data/plugins";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { buttonStyles } from "../ui/buttonStyles";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimatedSection } from "../ui/AnimatedSection";

export default function FeaturedPlugins() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" as const },
    },
  };

  return (
    <section id="work" className="mx-auto max-w-7xl px-6 py-24 scroll-mt-20">
      <AnimatedSection>
        <SectionHeading
          eyebrow="Portfolio & Showcases"
          title="Projects built by me"
          description="These are my example Minecraft plugins: BEDFIGHT, VaultSell, and Deathswap. Each one is built around a real server use case with practical configuration and gameplay flow."
        />
      </AnimatedSection>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {plugins.map((plugin) => {
          return (
            <motion.div key={plugin.name} variants={cardVariants} className="flex h-full">
              <Card hoverEffect className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-[#1d2229]/80 p-0">
                {/* Plugin Showcase Visual Preview */}
                <div className="relative h-48 w-full overflow-hidden border-b border-white/5 bg-slate-950/40">
                  {/* Subtle inner shadow overlay */}
                  <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#15181d]/85 via-transparent to-transparent" />
                  
                  <img
                    src={plugin.image}
                    alt={`${plugin.name} Visual Showcase`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Absolute Status Badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <Badge variant="success">
                      <Sparkles className="mr-1.5 h-3 w-3" />
                      {plugin.status}
                    </Badge>
                  </div>
                </div>

                {/* Plugin Content */}
                <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    {/* Header */}
                    <div>
                      <h3 className="text-xl font-bold text-white tracking-wide group-hover:text-amber-400 transition-colors">
                        {plugin.name}
                      </h3>
                      <p className="mt-2 text-xs text-zinc-300 leading-relaxed min-h-[36px]">
                        {plugin.description}
                      </p>
                    </div>

                    {/* Problem Solved Callout */}
                    <div className="rounded-2xl border border-amber-500/10 bg-amber-500/[0.02] p-4 flex gap-3 items-start">
                      <AlertCircle className="h-4.5 w-4.5 text-amber-400 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-amber-400">
                          Problem Solved
                        </span>
                        <p className="text-xs text-zinc-300 leading-relaxed">
                          {plugin.problem}
                        </p>
                      </div>
                    </div>

                    {/* Features list */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-zinc-400 block">
                        Core Features
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {plugin.features.map((feature) => (
                          <span
                            key={feature}
                            className="inline-flex items-center rounded-lg bg-white/[0.02] border border-white/5 px-2 py-0.5 text-[11px] text-zinc-300"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footer metadata & buttons */}
                  <div className="space-y-4 pt-4 border-t border-white/5">
                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-1">
                      {plugin.tech.map((techItem) => (
                        <span
                          key={techItem}
                          className="inline-flex text-[10px] font-mono font-semibold text-amber-400 bg-amber-400/5 border border-amber-400/10 rounded px-1.5 py-0.5"
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-3">
                      <a
                        href={plugin.downloadUrl}
                        download
                        className={buttonStyles({
                          variant: "primary",
                          size: "sm",
                          className: "flex-grow",
                        })}
                      >
                        <Download className="mr-2 h-3.5 w-3.5" />
                        Download
                      </a>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
