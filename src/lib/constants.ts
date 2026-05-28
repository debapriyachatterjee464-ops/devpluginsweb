export const siteConfig = {
  name: "DevPlugins",
  logoText: "DevPlugins.",
  tagline: "Custom Minecraft plugins for serious server owners.",
  title: "DevPlugins | Custom Minecraft Plugin Developer",
  description:
    "Custom Paper and Spigot plugin development for Minecraft server owners. GUIs, crates, economy systems, staff tools, bug fixing, and custom gameplay features.",
  discordUsername: "tntnotfoundirl",
  discordUrl: "https://discord.com/users/tntnotfoundirl",
  email: "devpluginssofficial@gmail.com",
  routes: {
    home: "/",
    work: "/#work",
    services: "/#services",
    about: "/about",
    contact: "/contact",
  },
} as const;

export const heroCopy = {
  headline: "Custom Minecraft Plugins Built for Serious Server Owners",
  subheadline:
    "I build optimized Paper/Spigot plugins, custom server systems, GUIs, economy features, staff tools, and gameplay mechanics with clean configs and reliable support.",
  badges: ["Paper / Spigot", "Custom GUIs", "Clean Configs", "Discord Support"],
} as const;

export const pageCopy = {
  about: {
    headline: "About the Developer Behind the Plugins",
    subheadline:
      "I build Minecraft server systems with a focus on clean configuration, stable behavior, and features that make servers feel unique.",
    introduction:
      "I'm a Minecraft plugin developer focused on building custom Paper/Spigot systems for server owners. I enjoy turning server ideas into usable features - from GUI menus and reward systems to staff tools, economy logic, and custom gameplay mechanics.",
  },
  contact: {
    headline: "Start a Plugin Project",
    subheadline:
      "Tell me what you want to build, your server version, budget range, and any plugin references. The more details you send, the better I can understand the project.",
  },
} as const;
