import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Server,
  Plug2,
  Layers3,
  Bolt,
} from "lucide-react";
import { Button, ButtonLink } from "../ui/Button";
import { Card } from "../ui/Card";
import { buttonStyles } from "../ui/buttonStyles";
import { siteConfig } from "../../lib/constants";

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.72, ease: "easeOut" },
    },
  };

  const wordVariants: Variants = {
    hidden: { opacity: 0, y: 34, rotateX: -18, filter: "blur(12px)" },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      filter: "blur(0px)",
      transition: { duration: 0.68, ease: "easeOut" },
    },
  };

  const headlineWords =
    "Custom Minecraft plugins that upgrade your server from basic to unforgettable.".split(
      " ",
    );

  const capabilities = [
    "Custom Paper plugins",
    "Spigot plugin systems",
    "Minigame development",
    "Vault economy tools",
    "Server configuration",
    "Permission setup",
    "Clean YAML configs",
    "GUI-based systems",
    "Bug fixing",
    "Plugin optimization",
    "Video editing",
    "Server launch support",
  ];

  return (
    <section className="relative mx-auto grid min-h-[calc(100vh-96px)] max-w-7xl items-center gap-12 px-6 pb-16 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:pb-20 lg:pt-32">
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
        className="absolute left-1/2 top-0 hidden w-screen -translate-x-1/2 overflow-hidden bg-slate-950 py-4 shadow-2xl shadow-slate-500/20 md:block"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-gradient-to-r from-slate-950 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 bg-gradient-to-l from-slate-950 to-transparent" />
        <motion.div
          className="flex w-max gap-3"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
        >
          {[...capabilities, ...capabilities].map((capability, index) => (
            <span
              key={`${capability}-${index}`}
              className="px-7 text-sm font-black uppercase tracking-[0.22em] text-[#f6d982]"
            >
              {capability}
            </span>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-800 shadow-lg shadow-slate-400/20"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          Built by a Minecraft plugin developer, for server owners
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-6">
          <motion.h1
            className="max-w-4xl text-5xl font-black leading-[0.95] tracking-tight text-slate-950 md:text-7xl"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.045 } },
            }}
          >
            {headlineWords.map((word, index) => {
              const highlighted =
                word.includes("upgrade") ||
                word.includes("unforgettable") ||
                word.includes("server");

              return (
                <span key={`${word}-${index}`}>
                  <motion.span
                    variants={wordVariants}
                    className={
                      highlighted
                        ? "inline-block bg-gradient-to-r from-[#8a5a16] via-[#c58b2a] to-[#f0c86a] bg-clip-text text-transparent drop-shadow-[0_1px_0_rgba(255,255,255,0.28)]"
                        : "inline-block"
                    }
                  >
                    {word}
                  </motion.span>{" "}
                </span>
              );
            })}
          </motion.h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-700 md:text-xl">
            I build Paper and Spigot plugins for serious server owners: minigames,
            economy systems, utility tools, config-first features, and gameplay
            logic that feels polished in production.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="grid gap-3 sm:flex">
          <Button
            type="button"
            variant="primary"
            size="lg"
            className="group"
            onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
          >
            View Projects
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <ButtonLink
            to="/about"
            variant="secondary"
            size="lg"
            className="!border-slate-900/10 !bg-white/90 !text-slate-950 shadow-lg shadow-slate-400/15 hover:!border-amber-600/35 hover:!bg-[#fffaf0] hover:!text-slate-950"
          >
            Why hire me?
          </ButtonLink>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="grid gap-3 pt-4 text-sm text-slate-700 sm:grid-cols-3"
        >
          {[
            ["Paper / Spigot", "Modern server APIs"],
            ["Config-first", "Clean setup files"],
            ["Built plugins", "BEDFIGHT, VaultSell, Deathswap"],
          ].map(([title, copy]) => (
            <div key={title} className="rounded-2xl border border-slate-900/10 bg-white/70 p-4 shadow-lg shadow-slate-400/10">
              <p className="font-semibold text-slate-950">{title}</p>
              <p className="mt-1 text-xs text-slate-600">{copy}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 34, scale: 0.96, rotate: -1.25 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
        transition={{ duration: 0.9, ease: "easeOut", delay: 0.35 }}
        className="relative mx-auto w-full max-w-[480px] justify-self-end lg:mr-0 lg:max-w-[500px]"
      >
        <motion.div
          className="absolute inset-10 -z-10 rounded-[2.5rem] bg-amber-400/18 blur-[110px]"
          animate={{ scale: [1, 1.06, 1], opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <Card className="relative overflow-hidden border-[#c8a86b]/45 bg-[#fbf3e4] p-0 shadow-[0_30px_80px_rgba(72,53,21,0.18)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_14%,rgba(184,132,41,0.16),transparent_24%),radial-gradient(circle_at_86%_16%,rgba(128,86,28,0.12),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.52),rgba(255,255,255,0.1))]" />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.22)_50%,transparent_100%)] opacity-60" />

          <div className="relative flex items-center justify-between border-b border-[#c9ab73]/35 bg-white/35 px-5 py-4 backdrop-blur">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#c8a86b]/35 bg-[#f8eed9] text-[#8a6422] shadow-sm">
                <Server className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8b6a2c]">
                  direct contact
                </p>
                <p className="font-mono text-xs text-slate-700">{siteConfig.discordUsername}</p>
              </div>
            </div>
            <span className="rounded-full border border-[#c8a86b]/35 bg-[#fff6e6] px-3 py-1 text-xs font-semibold text-[#8a6422]">
              Open for work
            </span>
          </div>

          <div className="relative p-5 xl:p-6">
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="space-y-4"
            >
              <div className="space-y-3">
                <p className="max-w-md text-2xl font-black leading-tight tracking-tight text-slate-950">
                  Send the plugin idea. I&apos;ll build the system around your server.
                </p>
                <p className="max-w-md text-sm leading-6 text-slate-700">
                  Custom plugins, server systems, configs, fixes, and launch support handled directly with me.
                </p>
              </div>

              <a
                href={siteConfig.discordUrl}
                target="_blank"
                rel="noreferrer"
                className={buttonStyles({
                  variant: "primary",
                  size: "lg",
                  className:
                    "w-full justify-start gap-3 !border-[#b88a2f]/40 !bg-gradient-to-r !from-[#a86e14] !via-[#f5d67a] !to-[#d6a13c] !text-slate-950 shadow-lg shadow-amber-500/15",
                })}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-black/10">
                  <DiscordMark />
                </span>
                Open Discord chat
                <ArrowRight className="ml-auto h-4 w-4" />
              </a>

              <div className="flex flex-wrap gap-2">
                {[
                  ["Plugins", Plug2],
                  ["Systems", Layers3],
                  ["Fixes", Bolt],
                ].map(([label, Icon], index) => (
                  <motion.span
                    key={label as string}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.28 + index * 0.05 }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#c8a86b]/30 bg-white/65 px-3 py-2 text-xs font-semibold text-slate-800"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#8a6422]" />
                    {label as string}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </Card>
      </motion.div>
    </section>
  );
}

function DiscordMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-4 w-4 text-slate-950"
    >
      <path
        d="M20.2 4.4c-1.5-1.1-3.2-1.8-5-2.1l-.2.4c1.7.4 3.3 1.1 4.6 2.1-1.4-.7-2.9-1.3-4.5-1.5-1.1-.1-2.2-.1-3.3 0-1.6.2-3.2.8-4.5 1.5 1.3-1 2.9-1.7 4.6-2.1l-.2-.4c-1.8.3-3.5 1-5 2.1C3.6 7.4 2.4 10.5 2 13.6c1.6 1.2 3.3 2 5.1 2.6.4-.5.8-1 1.1-1.6-.7-.3-1.3-.7-1.9-1.1.2-.1.4-.2.6-.4 3.7 1.7 7.7 1.7 11.4 0 .2.1.4.3.6.4-.6.4-1.2.8-1.9 1.1.3.6.7 1.1 1.1 1.6 1.8-.6 3.5-1.4 5.1-2.6-.4-3.1-1.6-6.2-3.1-9.2ZM9.3 12.8c-.9 0-1.7-.8-1.7-1.8s.7-1.8 1.7-1.8c.9 0 1.7.8 1.7 1.8s-.8 1.8-1.7 1.8Zm5.4 0c-.9 0-1.7-.8-1.7-1.8s.8-1.8 1.7-1.8 1.7.8 1.7 1.8-.7 1.8-1.7 1.8Z"
        fill="currentColor"
      />
    </svg>
  );
}
