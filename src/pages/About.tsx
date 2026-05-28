import { motion } from "framer-motion";
import { ShieldCheck, Heart, Award, ArrowRight, Clock, MessageSquare, Settings2 } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { ButtonLink } from "../components/ui/Button";
import { AnimatedSection } from "../components/ui/AnimatedSection";
import Experience from "../components/sections/Experience";
import { pageCopy } from "../lib/constants";
import { skills, carePoints, developmentStandards, timeline } from "../data/about";

export default function About() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:py-20 space-y-24">
      {/* 1. Page Hero */}
      <AnimatedSection>
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <Badge variant="success">Who I Am</Badge>
          <h1 className="text-4xl font-black tracking-tight text-slate-950 md:text-6xl leading-[1.1]">
            {pageCopy.about.headline}
          </h1>
          <p className="text-lg leading-relaxed text-slate-600">
            {pageCopy.about.subheadline}
          </p>
        </div>
      </AnimatedSection>

      {/* 2. Developer Introduction & Skills Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start">
        {/* Intro */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatedSection>
            <h2 className="text-2xl font-black text-slate-950 tracking-wide">My Developer Story</h2>
          </AnimatedSection>
          <AnimatedSection>
            <p className="text-slate-700 leading-relaxed text-base">
              {pageCopy.about.introduction}
            </p>
          </AnimatedSection>
          <AnimatedSection>
            <p className="text-slate-600 leading-relaxed text-sm">
              I do not build plugins as throwaway code. I care about how the
              server owner will configure it, how staff will use it, how players
              will experience it, and how stable it will feel during real server
              activity.
            </p>
          </AnimatedSection>
        </div>

        {/* 3. Skills & Tech */}
        <div className="space-y-6">
          <AnimatedSection>
            <h2 className="text-2xl font-black text-slate-950 tracking-wide">Skills & Tech Stack</h2>
          </AnimatedSection>
          <Card className="border border-white/10 bg-[#1f242c] p-6 space-y-4">
            <p className="text-xs text-zinc-300">
              The frameworks, database systems, and dependencies I work with daily:
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex text-xs font-mono font-medium text-amber-400 bg-amber-400/5 border border-amber-400/10 rounded-lg px-3 py-1.5"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <section className="space-y-12">
        <AnimatedSection>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
              Why server owners should hire me
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              You are not just paying for commands to compile. You are paying
              for someone who understands Minecraft server workflows, plugin
              setup, configuration, testing, and clear delivery.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Settings2,
              title: "Config-first builds",
              description:
                "Messages, permissions, timings, prices, and behavior are planned so you can manage the plugin without editing code.",
            },
            {
              icon: MessageSquare,
              title: "Clear communication",
              description:
                "Before building, I clarify the server version, plugin behavior, commands, permissions, and delivery expectations.",
            },
            {
              icon: Clock,
              title: "Server-ready thinking",
              description:
                "I focus on stable logic, clean player flow, staff-friendly setup, and features that make sense in an actual server.",
            },
          ].map((reason) => (
            <Card
              key={reason.title}
              className="border-white/10 bg-[#1d2229]/80 p-7"
              hoverEffect
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-amber-300">
                <reason.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white">{reason.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-300">
                {reason.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* 4. What I Care About */}
      <section className="space-y-12">
        <AnimatedSection>
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
              What I Care About
            </h2>
            <p className="max-w-2xl mx-auto text-sm text-slate-600 leading-relaxed">
              Every system I build is aligned around four foundational pillars of modern software quality.
            </p>
          </div>
        </AnimatedSection>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {carePoints.map((point) => (
            <motion.div key={point.title} variants={itemVariants}>
              <Card className="h-full border border-white/10 bg-[#1f242c] p-6 space-y-3 hover:border-amber-300/35 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center text-amber-400 shrink-0">
                  <Heart className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-white tracking-wide">
                  {point.title}
                </h3>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {point.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <Experience />

      {/* 5. My Development Standards & 6. Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
        {/* Development Standards */}
        <Card className="border border-white/10 bg-[#1f242c] p-8 space-y-6 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Award className="h-5 w-5 text-amber-400" />
              <h2 className="text-2xl font-bold text-white tracking-wide">Development Standards</h2>
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Every delivery is planned around practical plugin quality:
            </p>
            <ul className="space-y-3 text-sm text-zinc-300">
              {developmentStandards.map((std, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <ShieldCheck className="h-4.5 w-4.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>{std}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        {/* Timeline */}
        <Card className="border border-white/10 bg-[#1f242c] p-8 space-y-6">
          <h2 className="text-2xl font-bold text-white tracking-wide">Developer Milestones</h2>
          <div className="relative border-l border-white/10 pl-6 space-y-8 py-2">
            {timeline.map((milestone, idx) => (
              <div key={idx} className="relative">
                {/* Timeline node dot */}
                <span className="absolute -left-[31px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#15181d] border border-amber-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                </span>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {milestone}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* 7. CTA to Contact */}
      <AnimatedSection>
        <Card className="border border-white/10 bg-gradient-to-br from-white/[0.08] to-[#1a1f26] p-10 md:p-12 text-center space-y-6 relative overflow-hidden">
          <h2 className="text-2xl font-extrabold text-white md:text-3xl max-w-xl mx-auto leading-tight">
            Want to build a custom plugin for your server?
          </h2>
          <p className="text-zinc-300 max-w-md mx-auto text-xs leading-relaxed">
            Let's design a high-performance system for your Minecraft community today.
          </p>
          <div className="pt-2">
            <ButtonLink to="/contact" variant="primary" size="lg" className="group">
              Contact Me
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </ButtonLink>
          </div>
        </Card>
      </AnimatedSection>
    </div>
  );
}
