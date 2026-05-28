import { motion } from "framer-motion";
import { processSteps } from "../../data/process";
import { Card } from "../ui/Card";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimatedSection } from "../ui/AnimatedSection";

export default function Process() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const stepVariants = {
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
          eyebrow="My Workflow"
          title="A Clear Development Process"
          description="No random disappearing, no confusing delivery, no mystery files. Every project follows a clear, reliable flow from inception to execution."
        />
      </AnimatedSection>

      {/* Desktop / Tablet Timeline View */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="hidden md:flex flex-row items-stretch justify-between relative gap-6"
      >
        {/* Horizontal connector line */}
        <div className="absolute top-[32px] left-[10%] right-[10%] h-[1px] border-t border-dashed border-white/10 -z-10" />

        {processSteps.map((step, idx) => (
          <motion.div
            key={idx}
            variants={stepVariants}
            className="flex-grow flex-1 flex flex-col items-center text-center space-y-4 relative"
          >
            {/* Number circle */}
            <div className="w-16 h-16 rounded-full border border-white/10 bg-[#0B0D10] flex items-center justify-center text-xl font-bold font-mono text-amber-400 shadow-xl shadow-amber-500/5 select-none relative group hover:border-amber-400 hover:shadow-amber-500/10 transition-all duration-300">
              0{idx + 1}
              {/* Pulsing glow inside circle */}
              <div className="absolute inset-0.5 rounded-full bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Content card */}
            <Card className="flex-grow w-full border border-white/10 bg-[#1f242c] hover:border-amber-300/30 transition-all p-6 space-y-2">
              <h3 className="text-base font-bold text-white tracking-wide">
                {step.title}
              </h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                {step.description}
              </p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Mobile Stack View */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="md:hidden flex flex-col gap-6"
      >
        {processSteps.map((step, idx) => (
          <motion.div key={idx} variants={stepVariants}>
            <Card className="flex gap-4 items-start border border-white/10 bg-[#1f242c] p-5">
              <div className="w-10 h-10 rounded-full border border-white/10 bg-[#0B0D10] flex items-center justify-center text-sm font-bold font-mono text-amber-400 shrink-0">
                0{idx + 1}
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-white tracking-wide">
                  {step.title}
                </h3>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
