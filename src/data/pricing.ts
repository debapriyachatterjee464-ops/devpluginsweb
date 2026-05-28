import type { PricingPlan } from "../types/portfolio";

export const pricing: PricingPlan[] = [
  {
    name: "Small Plugin",
    price: "$15-$40",
    description: "Simple commands, menus, and utility features.",
    features: [
      "Simple commands",
      "Basic GUIs",
      "Configurable messages",
      "Small utility systems",
    ],
  },
  {
    name: "Medium Plugin",
    price: "$50-$120",
    description: "More complete server systems and feature plugins.",
    features: [
      "Crates",
      "Kits",
      "Staff tools",
      "Reward systems",
      "Permission-based features",
    ],
    highlighted: true,
  },
  {
    name: "Advanced Plugin",
    price: "$150+",
    description:
      "Complex systems with integrations, databases, or custom gameplay logic.",
    features: [
      "Database support",
      "Complex GUIs",
      "Custom gameplay systems",
      "Discord integration",
      "Minigame logic",
      "Longer support",
    ],
  },
];

export const pricingNote =
  "Source code, long-term updates, urgent delivery, and advanced integrations may affect pricing.";
