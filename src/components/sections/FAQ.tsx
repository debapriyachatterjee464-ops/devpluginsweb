import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { faq } from "../../data/faq";
import { Card } from "../ui/Card";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimatedSection } from "../ui/AnimatedSection";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="mx-auto max-w-4xl px-6 py-24">
      <AnimatedSection>
        <SectionHeading
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
          description="Everything you need to know about commission workflows, supported APIs, and delivery parameters."
        />
      </AnimatedSection>

      <div className="space-y-4">
        {faq.map((item, idx) => {
          const isOpen = openIndex === idx;

          return (
            <AnimatedSection key={idx}>
              <Card
                className={`p-0 border overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? "border-amber-500 bg-white/[0.04]"
                    : "border-white/10 bg-[#1f242c]"
                }`}
              >
                {/* Accordion Toggle Trigger Header */}
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-white transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5">
                    <HelpCircle
                      className={`h-4.5 w-4.5 shrink-0 transition-colors ${
                        isOpen ? "text-amber-400" : "text-zinc-400 group-hover:text-zinc-300"
                      }`}
                    />
                    <span className="text-sm tracking-wide md:text-base group-hover:text-amber-400 transition-colors duration-200">
                      {item.question}
                    </span>
                  </div>
                  <div className="shrink-0 rounded-lg bg-white/[0.04] border border-white/5 p-1.5 flex items-center justify-center">
                    {isOpen ? (
                      <Minus className="h-4 w-4 text-amber-400" />
                    ) : (
                      <Plus className="h-4 w-4 text-zinc-300" />
                    )}
                  </div>
                </button>

                {/* Animated expandable content body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 text-sm leading-relaxed text-zinc-300 border-t border-white/5 bg-slate-950/[0.05]">
                        <p>{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </AnimatedSection>
          );
        })}
      </div>
    </section>
  );
}
