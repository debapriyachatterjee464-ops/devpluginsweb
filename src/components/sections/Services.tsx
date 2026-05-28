import { motion } from "framer-motion";
import { Code2, PanelsTopLeft, Coins, Shield, Wrench, Settings } from "lucide-react";
import { services } from "../../data/services";
import { Card } from "../ui/Card";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimatedSection } from "../ui/AnimatedSection";

export default function Services() {
  // Mapping string to Lucide icon component
  const getIcon = (iconName: string) => {
    const props = { className: "h-6 w-6 text-amber-400 group-hover:scale-110 transition-transform duration-300" };
    switch (iconName) {
      case "Code2":
        return <Code2 {...props} />;
      case "PanelsTopLeft":
        return <PanelsTopLeft {...props} />;
      case "Coins":
        return <Coins {...props} />;
      case "Shield":
        return <Shield {...props} />;
      case "Wrench":
        return <Wrench {...props} />;
      case "Settings":
        return <Settings {...props} />;
      default:
        return <Code2 {...props} />;
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-24 scroll-mt-20">
      <AnimatedSection>
        <SectionHeading
          eyebrow="What I do"
          title="Plugin work that makes servers feel custom"
          description="I focus on the systems server owners actually need: reliable gameplay, clean configuration, economy logic, GUIs, setup support, and features that fit the server instead of fighting it."
        />
      </AnimatedSection>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
      >
        {services.map((service, idx) => (
          <motion.div key={idx} variants={itemVariants}>
            <Card hoverEffect className="group flex h-full flex-col items-start gap-5 border border-white/10 bg-[#1d2229]/75">
              {/* Icon frame */}
              <div className="rounded-2xl border border-white/5 bg-white/[0.04] p-4 flex items-center justify-center shrink-0">
                {getIcon(service.icon)}
              </div>

              {/* Service details */}
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white tracking-wide group-hover:text-amber-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
