import type { ProcessStep } from "../types/portfolio";

export const processSteps: ProcessStep[] = [
  {
    title: "Scope",
    description:
      "We define the plugin idea, commands, permissions, config options, server version, and expected behavior.",
  },
  {
    title: "Build",
    description:
      "I develop the plugin and share progress updates, screenshots, or short demo clips when useful.",
  },
  {
    title: "Test",
    description:
      "The plugin is tested for basic bugs, command behavior, permissions, and configuration issues.",
  },
  {
    title: "Deliver",
    description:
      "You receive the plugin jar, config files, setup instructions, and a support window for fixes.",
  },
];
