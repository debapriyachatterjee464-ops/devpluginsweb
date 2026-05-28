import type { PluginProject } from "../types/portfolio";

export const plugins: PluginProject[] = [
  {
    name: "BEDFIGHT",
    description:
      "A complete BedFight minigame plugin built for fast arena matches, clean team flow, bed protection, player elimination, and polished server-ready gameplay.",
    problem:
      "Server owners need a reliable PvP minigame that feels smooth in live matches without forcing staff to manage every round manually.",
    features: [
      "Arena-based match flow",
      "Team spawn handling",
      "Bed break detection",
      "Player elimination logic",
      "Round reset support",
      "Configurable messages",
      "Win conditions",
      "Staff-friendly setup",
    ],
    tech: ["Java", "Paper API", "Spigot API", "YAML"],
    status: "Built by me",
    image: "/plugins/BEDFIGHT.png",
    demoUrl: "#",
    sourceUrl: "#",
    downloadUrl: "/plugins/BedFight-1.0.0.jar",
  },
  {
    name: "VaultSell",
    description:
      "A Vault-connected selling system that lets players convert items into money through clean commands and configurable economy rules.",
    problem:
      "Economy servers need a simple sell workflow that respects Vault balances, configurable prices, and server-specific item values.",
    features: [
      "Vault economy support",
      "Sell command workflow",
      "Configurable item prices",
      "Permission checks",
      "Clean player messages",
      "Server shop balancing",
      "Lightweight runtime logic",
      "Easy YAML setup",
    ],
    tech: ["Java", "Paper API", "Vault", "YAML"],
    status: "Built by me",
    image: "/plugins/VaultSell.png",
    demoUrl: "#",
    sourceUrl: "#",
    downloadUrl: "/plugins/VaultSell-1.0.0.jar",
  },
  {
    name: "Deathswap",
    description:
      "A Deathswap gameplay plugin where players periodically swap positions and must survive with quick reactions, smart movement, and server-controlled round settings.",
    problem:
      "Survival and event servers need replayable challenge content that is easy to host, exciting to watch, and simple to configure.",
    features: [
      "Timed player swaps",
      "Round start and stop controls",
      "Survival win conditions",
      "Configurable swap interval",
      "Player state management",
      "Broadcast messages",
      "Event-host friendly flow",
      "Lightweight gameplay loop",
    ],
    tech: ["Java", "Paper API", "Spigot API", "YAML"],
    status: "Built by me",
    image: "/plugins/Deathswap.png",
    demoUrl: "#",
    sourceUrl: "#",
    downloadUrl: "/plugins/DeathSwap-1.0.0.jar",
  },
];
