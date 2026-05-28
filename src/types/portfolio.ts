export type PluginProject = {
  name: string;
  description: string;
  problem: string;
  features: string[];
  tech: string[];
  status:
    | "Built by me"
    | "Demo Project"
    | "Private Project"
    | "Concept Build"
    | "Personal Build";
  image: string;
  demoUrl: string;
  sourceUrl: string;
  downloadUrl: string;
};

export type Service = {
  title: string;
  description: string;
  icon: "Code2" | "PanelsTopLeft" | "Coins" | "Shield" | "Wrench" | "Settings";
};

export type Experience = {
  server: string;
  role: string;
  version: string;
  built: string[];
  result: string;
  status:
    | "Server Foundation"
    | "Company Work"
    | "Demo / Portfolio Project"
    | "Personal Build"
    | "Private Server Work"
    | "Client Work";
  linkUrl?: string;
  linkLabel?: string;
};

export type PricingPlan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type ProofItem = {
  label: string;
  description: string;
};
