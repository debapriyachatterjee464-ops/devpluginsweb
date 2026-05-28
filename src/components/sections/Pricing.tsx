import { motion } from "framer-motion";
import { Check, Info } from "lucide-react";
import { pricing, pricingNote } from "../../data/pricing";
import { Card } from "../ui/Card";
import { ButtonLink } from "../ui/Button";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimatedSection } from "../ui/AnimatedSection";

export default function Pricing() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <AnimatedSection>
        <SectionHeading
          eyebrow="Commission Rates"
          title="Simple Starting Ranges"
          description="Final pricing depends on custom specifications, target server API version, database needs, and post-delivery support requirements."
        />
      </AnimatedSection>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch"
      >
        {pricing.map((plan) => {
          const isHighlighted = plan.highlighted;

          return (
            <motion.div key={plan.name} variants={cardVariants} className="flex h-full">
              <Card
                className={`flex flex-col justify-between h-full w-full p-8 border relative overflow-hidden transition-all duration-300 ${
                  isHighlighted
                    ? "border-amber-500 bg-white/[0.04] shadow-amber-500/5 ring-1 ring-amber-500/20"
                    : "border-white/10 bg-[#1f242c] hover:border-amber-300/25"
                }`}
              >
                {/* Popular / Highlighted Label Tag */}
                {isHighlighted && (
                  <div className="absolute top-0 right-0">
                    <span className="bg-amber-500 text-slate-950 text-[10px] font-bold font-mono tracking-widest uppercase py-1 px-4 rounded-bl-xl shadow-md">
                      Recommended
                    </span>
                  </div>
                )}

                {/* Content */}
                <div className="space-y-6">
                  {/* Title and pricing tag */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-white tracking-wide">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-zinc-300">
                      {plan.description}
                    </p>
                    <div className="pt-2 flex items-baseline">
                      <span className="text-4xl font-extrabold text-white tracking-tight">
                        {plan.price}
                      </span>
                      <span className="ml-1 text-xs font-mono text-zinc-400">/ project starting</span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-[1px] bg-white/5" />

                  {/* Feature list */}
                  <ul className="space-y-4 text-sm text-zinc-300">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3">
                        <Check className="h-4.5 w-4.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Button Action */}
                <div className="pt-8">
                  <ButtonLink
                    to="/contact"
                    variant={isHighlighted ? "primary" : "secondary"}
                    fullWidth
                    size="md"
                  >
                    Book Plan
                  </ButtonLink>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Pricing Footnote */}
      <AnimatedSection>
        <div className="mt-12 max-w-2xl mx-auto rounded-2xl border border-slate-900/10 bg-white/80 p-5 flex items-start gap-4 shadow-xl shadow-slate-400/15">
          <Info className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-slate-600">
            <strong className="text-slate-950">Note: </strong>
            {pricingNote}
          </p>
        </div>
      </AnimatedSection>
    </section>
  );
}
