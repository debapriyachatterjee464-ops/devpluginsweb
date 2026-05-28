import { motion, Variants } from "framer-motion";
import { Server, Layers, CheckCircle, ExternalLink } from "lucide-react";
import { experiences } from "../../data/experience";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimatedSection } from "../ui/AnimatedSection";

export default function Experience() {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: "easeOut" as const },
    },
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <AnimatedSection>
        <SectionHeading
          eyebrow="My Experience"
          title="Server Experience"
          description="Real server-focused plugin development built inside genuine gameplay ecosystems, not isolated test worlds."
        />
      </AnimatedSection>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2"
      >
        {experiences.map((exp, idx) => {
          const statusVariant =
            exp.status === "Server Foundation"
              ? "success"
              : exp.status === "Company Work" || exp.status === "Client Work"
              ? "info"
              : exp.status === "Personal Build"
              ? "purple"
              : "default";

          return (
            <motion.div key={idx} variants={cardVariants}>
              <Card hoverEffect className="relative h-full overflow-hidden border border-white/10 bg-[#1d2229]/80 p-8 space-y-6 group">
                {/* Visual glow accent on hover */}
                <div className="absolute top-0 right-0 h-32 w-32 -mr-8 -mt-8 rounded-full bg-amber-500/[0.02] group-hover:bg-amber-500/[0.04] blur-xl transition-colors" />

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl border border-white/5 bg-white/[0.04] p-3 flex items-center justify-center shrink-0">
                      <Server className="h-5 w-5 text-amber-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white tracking-wide">
                        {exp.server}
                      </h3>
                      <p className="text-sm text-zinc-300 font-medium">{exp.role}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 sm:self-center">
                    <Badge variant="info">{exp.version}</Badge>
                    <Badge variant={statusVariant}>{exp.status}</Badge>
                  </div>
                </div>

                {/* What was built */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                    <Layers className="h-3.5 w-3.5 text-amber-400" />
                    Systems Configured & Developed
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-zinc-300">
                    {exp.built.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Result achieved */}
                <div className="rounded-2xl border border-amber-500/10 bg-amber-500/[0.01] p-5 space-y-2">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                    <CheckCircle className="h-3.5 w-3.5 shrink-0" />
                    Project Outcome
                  </h4>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {exp.result}
                  </p>
                </div>

                {exp.linkUrl && (
                  <a
                    href={exp.linkUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-semibold text-white transition hover:border-amber-300/40 hover:bg-white/[0.10] hover:text-amber-300"
                  >
                    {exp.linkLabel ?? "Visit"}
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                )}
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
