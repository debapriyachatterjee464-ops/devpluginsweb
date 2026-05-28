# Premium Minecraft Plugin Developer Portfolio — Build Documentation

## 1. Project Overview

Build a premium, professional portfolio website for a Minecraft plugin developer. The website should target Minecraft server owners who may want to hire the developer for custom plugin development, server systems, bug fixing, plugin setup, or long-term development work.

This should not feel like a generic developer résumé portfolio. It should feel like a premium plugin development studio landing page with strong trust signals, polished UI, smooth animations, clean project showcases, and a direct conversion path.

The website will have 3 pages:

1. Home / Landing Page
2. About Me
3. Contact Me

All pages must share the same visual language: premium gray background, modern typography, glass-style cards, soft shadows, subtle gradients, smooth animations, and professional spacing.

The website will be deployed on Vercel.

---

## 2. Main Goal

The website should convince Minecraft server owners that the developer is capable, trustworthy, and worth contacting.

The core message:

> I build stable, configurable, optimized Minecraft plugins for serious server owners.

The website should sell four things:

1. Plugin development skill
2. Minecraft server understanding
3. Professional communication
4. Trustworthy delivery process

Avoid making the website only about the developer. The landing page should focus on what problems the developer solves for server owners.

---

## 3. Tech Stack

Use the following stack:

* React
* TypeScript
* Vite
* Tailwind CSS
* React Router
* Framer Motion
* Lucide React
* EmailJS
* Vercel deployment

Recommended packages:

```bash
npm create vite@latest plugin-portfolio -- --template react-ts
cd plugin-portfolio
npm install
npm install react-router-dom framer-motion lucide-react @emailjs/browser
npm install -D tailwindcss @tailwindcss/vite
```

Use React Router for the three pages:

* `/`
* `/about`
* `/contact`

---

## 4. Design Direction

### Visual Style

The website should look premium, calm, and professional.

Use a premium gray/dark theme, not pure black everywhere.

Suggested colors:

```txt
Main background: #0B0D10
Secondary background: #111418
Card background: rgba(255, 255, 255, 0.045)
Card border: rgba(255, 255, 255, 0.10)
Primary text: #F5F5F5
Secondary text: #A1A1AA
Muted text: #71717A
Accent: #22C55E or #38BDF8
Accent secondary: #A855F7
```

Preferred palette:

```txt
Premium gray + emerald/cyan accents
```

Avoid childish Minecraft grass/dirt themes. The target look is “premium dev studio”, not “2014 Bukkit forum banner”.

### Typography

Use modern premium fonts.

Recommended font pairing:

```txt
Headings: Satoshi, Inter Tight, Plus Jakarta Sans, or Space Grotesk
Body: Inter, Manrope, or Geist Sans
Code/terminal accents: JetBrains Mono
```

Since this is a Vite React app, fonts can be imported from Google Fonts inside `index.css` if using free fonts.

Recommended simple setup:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');
```

Use:

```css
body {
  font-family: 'Inter', sans-serif;
}
```

For code/terminal text:

```css
.font-mono {
  font-family: 'JetBrains Mono', monospace;
}
```

### General UI Rules

Use:

* Rounded corners: `rounded-2xl` or `rounded-3xl`
* Card borders: `border border-white/10`
* Card backgrounds: `bg-white/[0.04]`
* Blurs: `backdrop-blur-xl`
* Max width: `max-w-7xl`
* Section padding: `py-24`
* Page padding: `px-6`
* Smooth hover effects
* Subtle animated gradients
* No overwhelming particles
* No auto-playing music
* No fake testimonials
* No skill bars

Avoid:

* “Java 90%” skill bars
* Overused stock icons everywhere
* Neon overload
* Too many animations
* Giant blocks of text
* Fake clients or fake numbers

---

## 5. Website Pages

## Page 1: Home / Landing Page

Route:

```txt
/
```

Purpose:

The landing page is the main sales page. It should contain almost everything important: hero, proof, services, plugins, process, experience, pricing, FAQ, and contact CTA.

### Home Page Section Order

Use this exact order:

1. Navbar
2. Hero
3. Proof Bar
4. Featured Plugins
5. Services
6. Development Process
7. Server Experience / Worked With
8. Pricing
9. FAQ
10. Final CTA
11. Footer

---

## 6. Shared Layout

All pages should use the same layout wrapper.

### Global Page Background

The entire app should have:

```tsx
<main className="min-h-screen bg-[#0B0D10] text-white">
```

Add subtle background effects:

* radial gradient glow behind hero
* faint grid pattern
* blurred circles
* premium gray sections

Example background utility:

```tsx
<div className="pointer-events-none fixed inset-0 -z-10">
  <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />
  <div className="absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />
  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:80px_80px] opacity-20" />
</div>
```

---

## 7. Navbar

Component:

```txt
src/components/layout/Navbar.tsx
```

Navbar should be sticky, glassy, and shared across all pages.

Navbar links:

```txt
Home
Work
Services
About
Contact
```

CTA button:

```txt
Start a Project
```

Click behavior:

* Home → `/`
* Work → `/#work`
* Services → `/#services`
* About → `/about`
* Contact → `/contact`
* Start a Project → `/contact`

Navbar styling:

```txt
fixed top-0 z-50 w-full border-b border-white/10 bg-[#0B0D10]/70 backdrop-blur-xl
```

Logo options:

```txt
DevPlugins
YourName.dev
PluginForge
```

Use a simple text logo with accent dot:

```txt
DevPlugins.
```

Logo styling:

```txt
font-bold tracking-tight text-white
accent dot in emerald/cyan
```

Mobile navbar:

* Use a hamburger menu
* Slide-down menu or simple dropdown
* CTA remains visible or inside dropdown

---

## 8. Hero Section

Component:

```txt
src/components/sections/Hero.tsx
```

Hero should be the most premium part of the website.

### Hero Content

Headline:

```txt
Custom Minecraft Plugins Built for Serious Server Owners
```

Alternative headline:

```txt
Premium Minecraft Plugin Development for Servers That Want to Stand Out
```

Subheadline:

```txt
I build optimized Paper/Spigot plugins, custom server systems, GUIs, economy features, staff tools, and gameplay mechanics with clean configs and reliable support.
```

Primary CTA:

```txt
View My Work
```

Secondary CTA:

```txt
Start a Project
```

Hero badges:

```txt
Paper / Spigot
Custom GUIs
Clean Configs
Discord Support
```

### Hero Right Side

Create a premium fake plugin dashboard card.

Example card content:

```txt
Plugin System
Status: Online
API: Paper / Spigot
Database: SQLite / MySQL
TPS Impact: Low
Support: Included
```

Also include a mini terminal/code block:

```java
plugin.getServer().getPluginManager().registerEvents(
    new RewardListener(plugin),
    plugin
);
```

Design:

* Large glass card
* Inner stat cards
* Small glowing status dot
* Monospace code preview
* Subtle floating animation

### Hero Animation

Use Framer Motion:

* Headline fades in from bottom
* Subheadline appears after slight delay
* CTA buttons appear after delay
* Dashboard card floats slightly

Keep animations smooth and subtle.

Do not animate every word individually unless done cleanly.

---

## 9. Proof Bar

Component:

```txt
src/components/sections/ProofBar.tsx
```

This section should quickly show trust signals.

Example proof items:

```txt
5+ Plugins Built
Paper/Spigot Focused
Configurable Systems
Discord Communication
Clean Delivery
```

If real numbers are not available, use non-numeric proof:

```txt
Custom Plugin Development
Server Feature Systems
Bug Fixing & Setup
Config-First Delivery
Support After Delivery
```

Use honest numbers only. Do not fake clients or results.

Styling:

* horizontal glass container
* each item separated by border
* responsive grid on mobile

---

## 10. Featured Plugins Section

Component:

```txt
src/components/sections/FeaturedPlugins.tsx
```

Section ID:

```txt
work
```

This is the most important sales section.

Title:

```txt
Featured Plugin Work
```

Subtitle:

```txt
A selection of custom systems, plugin concepts, and server tools built for Minecraft server owners.
```

Each plugin card should include:

* Plugin name
* Short description
* Problem solved
* Key features
* Tech stack
* Status
* Demo button
* GitHub/BuiltByBit button if available

Example plugin card data:

```ts
export const plugins = [
  {
    name: "CrateForge",
    description:
      "A configurable crate rewards plugin with GUI previews, weighted rewards, cooldowns, and permission-based crates.",
    problem:
      "Server owners needed a clean reward system that could be configured without touching code.",
    features: [
      "Animated crate GUI",
      "Weighted rewards",
      "Permission-based crates",
      "Cooldown system",
      "Configurable messages",
      "SQLite support"
    ],
    tech: ["Java", "Paper API", "YAML", "SQLite"],
    status: "Demo Project",
    demoUrl: "#",
    sourceUrl: "#"
  },
  {
    name: "StaffCore",
    description:
      "A staff utility plugin for moderation workflows, quick actions, vanish tools, and admin commands.",
    problem:
      "Staff needed faster tools to manage players without typing long command chains.",
    features: [
      "Staff mode",
      "Vanish toggle",
      "Freeze command",
      "Report alerts",
      "Permission checks",
      "Action logs"
    ],
    tech: ["Java", "Paper API", "YAML"],
    status: "Private Project",
    demoUrl: "#",
    sourceUrl: "#"
  },
  {
    name: "QuestBoard",
    description:
      "A lightweight quest and task system with progress tracking, rewards, and configurable objectives.",
    problem:
      "The server needed repeatable player goals to improve retention.",
    features: [
      "Daily quests",
      "Progress tracking",
      "Reward commands",
      "GUI quest board",
      "Configurable objectives",
      "Placeholder support"
    ],
    tech: ["Java", "Paper API", "YAML", "PlaceholderAPI"],
    status: "Concept Build",
    demoUrl: "#",
    sourceUrl: "#"
  }
];
```

Card layout:

* Large premium card
* Top label: status
* Plugin name
* Description
* “Problem solved” callout
* Feature chips
* Tech chips
* Buttons

Use 2-column grid on desktop, 1-column on mobile.

---

## 11. Services Section

Component:

```txt
src/components/sections/Services.tsx
```

Section ID:

```txt
services
```

Title:

```txt
Services for Minecraft Server Owners
```

Subtitle:

```txt
From simple commands to full gameplay systems, I build plugins that fit your server instead of forcing your server to fit generic plugins.
```

Service cards:

1. Custom Plugin Development
2. GUI-Based Server Systems
3. Economy & Reward Systems
4. Staff Tools & Moderation
5. Bug Fixing & Optimization
6. Plugin Setup & Configuration

Example service data:

```ts
export const services = [
  {
    title: "Custom Plugin Development",
    description:
      "From commands and menus to complete gameplay systems built for Paper/Spigot servers.",
    icon: "Code2"
  },
  {
    title: "GUI-Based Systems",
    description:
      "Clean inventory menus, admin panels, player dashboards, reward previews, and server navigation.",
    icon: "PanelsTopLeft"
  },
  {
    title: "Economy & Rewards",
    description:
      "Crates, kits, ranks, coins, reward systems, cooldowns, and permission-based features.",
    icon: "Coins"
  },
  {
    title: "Staff Tools",
    description:
      "Moderation tools, vanish, freeze, reports, logs, alerts, and workflow improvements.",
    icon: "Shield"
  },
  {
    title: "Bug Fixing & Optimization",
    description:
      "Fix broken features, reduce unnecessary lag, clean configs, and improve plugin behavior.",
    icon: "Wrench"
  },
  {
    title: "Plugin Setup",
    description:
      "Install, configure, and customize existing plugins to match your server's style and gameplay.",
    icon: "Settings"
  }
];
```

Use Lucide React icons.

---

## 12. Development Process Section

Component:

```txt
src/components/sections/Process.tsx
```

Title:

```txt
A Clear Development Process
```

Subtitle:

```txt
No random disappearing, no confusing delivery, no mystery files. Every project follows a clear flow.
```

Steps:

1. Scope
2. Build
3. Test
4. Deliver

Detailed copy:

```txt
1. Scope
We define the plugin idea, commands, permissions, config options, server version, and expected behavior.

2. Build
I develop the plugin and share progress updates, screenshots, or short demo clips when useful.

3. Test
The plugin is tested for basic bugs, command behavior, permissions, and configuration issues.

4. Deliver
You receive the plugin jar, config files, setup instructions, and a support window for fixes.
```

Design:

* Timeline layout on desktop
* Card stack on mobile
* Small numbered circles
* Accent line between steps

---

## 13. Server Experience / Worked With Section

Component:

```txt
src/components/sections/Experience.tsx
```

Title:

```txt
Server Experience
```

Subtitle:

```txt
Real server-focused development, not random code with no gameplay context.
```

Each experience card should include:

* Server/project name
* Role
* What was built
* Minecraft version
* Result
* Status

Example data:

```ts
export const experiences = [
  {
    server: "Demo Survival Network",
    role: "Plugin Developer",
    version: "Paper 1.20+",
    built: [
      "Custom rank GUI",
      "Reward command system",
      "Staff utility commands"
    ],
    result:
      "Created configurable systems to reduce manual staff work and improve player experience.",
    status: "Demo / Portfolio Project"
  }
];
```

If there are no real paid clients yet, label honestly:

```txt
Demo / Portfolio Project
Personal Build
Private Server Work
Client Work
```

Never fake client work.

---

## 14. Pricing Section

Component:

```txt
src/components/sections/Pricing.tsx
```

Title:

```txt
Simple Starting Ranges
```

Subtitle:

```txt
Final pricing depends on complexity, timeline, server version, database needs, and support requirements.
```

Pricing cards:

### Small Plugin

Price:

```txt
$15–$40
```

Includes:

```txt
Simple commands
Basic GUIs
Configurable messages
Small utility systems
```

### Medium Plugin

Price:

```txt
$50–$120
```

Includes:

```txt
Crates
Kits
Staff tools
Reward systems
Permission-based features
```

### Advanced Plugin

Price:

```txt
$150+
```

Includes:

```txt
Database support
Complex GUIs
Custom gameplay systems
Discord integration
Minigame logic
Longer support
```

Add note:

```txt
Source code, long-term updates, urgent delivery, and advanced integrations may affect pricing.
```

Pricing cards should not look cheap. Use premium layout and subtle accent border on the recommended plan.

---

## 15. FAQ Section

Component:

```txt
src/components/sections/FAQ.tsx
```

Use accordion style or simple cards.

Questions:

```txt
What server versions do you support?
Do you work with Paper and Spigot?
Can you edit an existing plugin?
Do you provide source code?
How do payments work?
Do you offer support after delivery?
Can you work long-term for a server?
```

Example answers:

```txt
What server versions do you support?
I mainly build for modern Paper/Spigot servers. The exact version is confirmed before the project starts.

Can you edit an existing plugin?
Yes, if the source code is available or the requested changes are possible through configuration. I do not decompile or steal paid plugins.

Do you provide source code?
Source code can be included depending on the project agreement.

Do you offer support after delivery?
Yes, each project can include a support window for bug fixes related to the delivered work.
```

Important: Do not promise things that are not guaranteed.

---

## 16. Final CTA Section

Component:

```txt
src/components/sections/FinalCTA.tsx
```

Title:

```txt
Have a plugin idea for your server?
```

Subtitle:

```txt
Send the project details, server version, budget range, and what you want the plugin to do. I’ll review it and reply with the next steps.
```

Buttons:

```txt
Start a Project
Add Me on Discord
```

Primary button links to `/contact`.

Discord button can link to Discord username instructions or a direct Discord invite if available.

---

## 17. About Me Page

Route:

```txt
/about
```

Component:

```txt
src/pages/About.tsx
```

Purpose:

Build trust and show the developer’s story, experience, standards, and values.

This page should not be a boring autobiography. Keep it focused on why server owners should trust the developer.

### About Page Structure

1. Page Hero
2. Developer Introduction
3. Skills & Tech
4. What I Care About
5. My Development Standards
6. Experience Timeline
7. CTA to Contact

### About Hero

Headline:

```txt
About the Developer Behind the Plugins
```

Subheadline:

```txt
I build Minecraft server systems with a focus on clean configuration, stable behavior, and features that make servers feel unique.
```

### Developer Introduction

Write in first person.

Example:

```txt
I’m a Minecraft plugin developer focused on building custom Paper/Spigot systems for server owners. I enjoy turning server ideas into usable features — from GUI menus and reward systems to staff tools, economy logic, and custom gameplay mechanics.
```

### Skills & Tech

Show as premium cards/chips:

```txt
Java
Paper API
Spigot API
YAML Configuration
SQLite
MySQL
PlaceholderAPI
Vault
Discord Integration
Git/GitHub
```

### What I Care About

Cards:

```txt
Clean Configs
Plugins should be easy to configure without touching code.

Reliable Behavior
Commands, permissions, cooldowns, and GUIs should work as expected.

Server Performance
Features should be built with performance in mind, not random laggy loops.

Clear Communication
Server owners should know what is being built and what they will receive.
```

### Development Standards

Include:

```txt
Permission checks
Configurable messages
Version compatibility discussion
Clear setup instructions
Basic testing before delivery
Support window after delivery
```

### Timeline

Example:

```txt
Started with Minecraft server customization
Learned Java plugin development
Built demo plugins and private server tools
Now accepting custom plugin commissions
```

### CTA

```txt
Want to build a custom plugin for your server?
```

Button:

```txt
Contact Me
```

---

## 18. Contact Me Page

Route:

```txt
/contact
```

Component:

```txt
src/pages/Contact.tsx
```

Purpose:

Convert visitors into leads.

### Contact Page Structure

1. Contact Hero
2. Contact Form
3. Discord Contact Card
4. Project Info Checklist
5. Response Expectation
6. Footer

### Contact Hero

Headline:

```txt
Start a Plugin Project
```

Subheadline:

```txt
Tell me what you want to build, your server version, budget range, and any plugin references. The more details you send, the better I can understand the project.
```

### Contact Form Fields

Required fields:

```txt
Name
Email
Discord username
Project type
Budget range
Server version
Message
```

Project type options:

```txt
Custom Plugin
Bug Fix
Plugin Setup
Server System
Long-Term Developer
Other
```

Budget range options:

```txt
$15–$50
$50–$150
$150–$300
$300+
Not sure yet
```

Server version placeholder:

```txt
Example: Paper 1.20.4
```

Message placeholder:

```txt
Describe the plugin idea, commands, permissions, GUI behavior, database needs, references, and deadline if any.
```

### EmailJS Integration

Install:

```bash
npm install @emailjs/browser
```

Environment variables:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Important:

Vite only exposes environment variables that start with `VITE_`.

Use EmailJS only on the contact form.

Basic logic:

```tsx
import emailjs from "@emailjs/browser";
import { useState } from "react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function sendEmail(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError("");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        e.currentTarget,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      e.currentTarget.reset();
      setSuccess(true);
    } catch {
      setError("Message failed. Please contact me on Discord instead.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={sendEmail}>
      {/* form fields */}
    </form>
  );
}
```

Do not only use `alert()`. Show proper success/error UI inside the page.

### Discord Contact Card

Add a separate card:

```txt
Prefer Discord?
Add me: your_discord_username
```

Button:

```txt
Copy Discord
```

Optional:

Use `navigator.clipboard.writeText()` to copy Discord username.

### Project Info Checklist

Add a small card:

```txt
Before contacting, try to include:
- Server version
- Plugin idea
- Commands needed
- Permissions needed
- GUI examples
- Budget range
- Deadline
- References or similar plugins
```

This helps filter low-quality leads.

---

## 19. Folder Structure

Use this folder structure:

```txt
plugin-portfolio/
  public/
    favicon.svg
    og-image.png
    plugins/
      crateforge.png
      staffcore.png
      questboard.png

  src/
    assets/

    components/
      layout/
        Navbar.tsx
        Footer.tsx
        PageShell.tsx

      ui/
        Button.tsx
        Card.tsx
        Badge.tsx
        SectionHeading.tsx
        AnimatedSection.tsx

      sections/
        Hero.tsx
        ProofBar.tsx
        FeaturedPlugins.tsx
        Services.tsx
        Process.tsx
        Experience.tsx
        Pricing.tsx
        FAQ.tsx
        FinalCTA.tsx

      contact/
        ContactForm.tsx
        DiscordCard.tsx
        ProjectChecklist.tsx

    data/
      plugins.ts
      services.ts
      experience.ts
      pricing.ts
      faq.ts

    pages/
      Home.tsx
      About.tsx
      Contact.tsx

    lib/
      constants.ts
      utils.ts

    App.tsx
    main.tsx
    index.css

  .env.example
  package.json
  vite.config.ts
  tsconfig.json
```

---

## 20. Data Files

Keep repeated content in data files.

### `src/data/plugins.ts`

```ts
export const plugins = [
  {
    name: "CrateForge",
    description:
      "A configurable crate rewards plugin with GUI previews, weighted rewards, cooldowns, and permission-based crates.",
    problem:
      "Server owners needed a clean reward system that could be configured without touching code.",
    features: [
      "Animated crate GUI",
      "Weighted rewards",
      "Permission-based crates",
      "Cooldown system",
      "Configurable messages",
      "SQLite support"
    ],
    tech: ["Java", "Paper API", "YAML", "SQLite"],
    status: "Demo Project",
    image: "/plugins/crateforge.png",
    demoUrl: "#",
    sourceUrl: "#"
  }
];
```

### `src/data/services.ts`

```ts
export const services = [
  {
    title: "Custom Plugin Development",
    description:
      "From simple commands to complete gameplay systems built for Paper/Spigot servers.",
    icon: "Code2"
  },
  {
    title: "GUI-Based Systems",
    description:
      "Inventory menus, admin panels, player dashboards, reward previews, and server navigation.",
    icon: "PanelsTopLeft"
  }
];
```

### `src/data/pricing.ts`

```ts
export const pricing = [
  {
    name: "Small Plugin",
    price: "$15–$40",
    description: "Simple commands, menus, and utility features.",
    features: [
      "Simple commands",
      "Basic GUI",
      "Configurable messages",
      "Small utility systems"
    ]
  },
  {
    name: "Medium Plugin",
    price: "$50–$120",
    description: "More complete server systems and feature plugins.",
    features: [
      "Crates",
      "Kits",
      "Staff tools",
      "Reward systems",
      "Permission-based features"
    ],
    highlighted: true
  },
  {
    name: "Advanced Plugin",
    price: "$150+",
    description: "Complex systems with integrations, databases, or custom gameplay logic.",
    features: [
      "Database support",
      "Complex GUIs",
      "Discord integration",
      "Custom gameplay systems",
      "Longer support"
    ]
  }
];
```

---

## 21. Reusable UI Components

### Button Component

Create a reusable Button component with variants:

```txt
primary
secondary
ghost
```

Primary:

```txt
emerald/cyan background, dark text
```

Secondary:

```txt
transparent background, white border
```

Ghost:

```txt
no border, hover background
```

### Card Component

Reusable premium card:

```tsx
<div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl">
```

### Badge Component

```tsx
<span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-zinc-300">
```

### SectionHeading Component

Props:

```ts
type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};
```

### AnimatedSection Component

Wrap sections with Framer Motion:

```tsx
import { motion } from "framer-motion";

export function AnimatedSection({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </motion.div>
  );
}
```

---

## 22. Animation Rules

Use Framer Motion for:

* Hero entrance
* Dashboard card floating
* Section fade-up
* Plugin cards hover
* Button hover
* FAQ expand/collapse if used

Do not overdo animations.

Recommended animation style:

```txt
opacity: 0 to 1
y: 20–32 to 0
duration: 0.4–0.7
ease: easeOut
viewport once: true
```

Hero dashboard floating:

```tsx
animate={{ y: [0, -10, 0] }}
transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
```

Hover card effect:

```txt
hover:-translate-y-1
hover:border-emerald-400/40
transition-all
duration-300
```

---

## 23. Routing Setup

Use React Router.

### `src/App.tsx`

```tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0B0D10] text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
```

For Vercel SPA routing, add `vercel.json`:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/"
    }
  ]
}
```

---

## 24. Tailwind / CSS Setup

### `src/index.css`

Include:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');
@import "tailwindcss";

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: #0B0D10;
  color: #ffffff;
  font-family: 'Inter', sans-serif;
}

::selection {
  background: rgba(34, 197, 94, 0.35);
  color: white;
}
```

Add custom utility classes if needed:

```css
.glass-card {
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(20px);
}
```

---

## 25. SEO / Meta

Even though this is a React SPA, still set good metadata in `index.html`.

Suggested title:

```txt
DevPlugins | Custom Minecraft Plugin Developer
```

Description:

```txt
Custom Paper and Spigot plugin development for Minecraft server owners. GUIs, crates, economy systems, staff tools, bug fixing, and custom gameplay features.
```

Open Graph image:

```txt
/public/og-image.png
```

Use a premium OG image with:

```txt
DevPlugins
Custom Minecraft Plugin Developer
Paper / Spigot / Java
```

---

## 26. Contact Form EmailJS Template Fields

The EmailJS template should receive these variables:

```txt
from_name
from_email
discord
project_type
budget
server_version
message
```

Form field names must match the EmailJS template variables.

Example form field names:

```tsx
<input name="from_name" />
<input name="from_email" />
<input name="discord" />
<select name="project_type" />
<select name="budget" />
<input name="server_version" />
<textarea name="message" />
```

---

## 27. Accessibility Requirements

The website should be polished but still usable.

Requirements:

* Buttons must be keyboard accessible
* Inputs must have labels or accessible placeholders
* Use semantic HTML
* Maintain good contrast
* Add `aria-label` where needed
* Do not rely only on color for important states
* Mobile menu must be usable by keyboard
* All images should have alt text
* Form success/error messages should be readable

---

## 28. Responsive Design

Breakpoints:

* Mobile: 1 column
* Tablet: 2 columns where useful
* Desktop: 2–3 columns

Important mobile behavior:

* Hero becomes single column
* Dashboard card below text
* Navbar collapses
* Pricing cards stack
* Plugin cards stack
* Contact form full width

Minimum padding:

```txt
px-6 on mobile
px-8 on tablet
max-w-7xl centered on desktop
```

---

## 29. Performance Requirements

Keep the website fast.

Requirements:

* Avoid huge images
* Use compressed `.webp` images where possible
* Avoid unnecessary libraries
* Do not use heavy particle backgrounds
* Lazy-load images if needed
* Keep animation simple
* No video autoplay unless muted, optimized, and small

---

## 30. Footer

Footer content:

```txt
Logo
Short tagline
Quick links
Discord
Email
Copyright
```

Example:

```txt
DevPlugins.
Custom Minecraft plugins for serious server owners.

Home
Work
Services
About
Contact

Discord: yourdiscord
Email: youremail@example.com
```

---

## 31. Tone and Copywriting Rules

The copy should be:

* Professional
* Confident
* Clear
* Specific
* Client-focused

Avoid:

```txt
I am passionate about coding
I make the best plugins
Cheap Minecraft plugins
DM me bro
Java expert 100%
```

Use:

```txt
I build stable, configurable Minecraft plugins for Paper/Spigot servers.
Designed for server owners who need reliable custom systems, not broken copy-paste code.
Clear scope, clean delivery, and support after delivery.
```

---

## 32. Final Build Checklist

Before considering the project complete, confirm:

* Home page is complete
* About page is complete
* Contact page is complete
* Navbar works on desktop and mobile
* All internal links work
* Contact form works with EmailJS
* Success/error states work
* Site is responsive
* Animations are smooth
* No fake claims are used
* Plugin cards are data-driven
* Pricing cards are clean
* Footer has correct links
* Vercel deployment works
* Environment variables are configured
* `vercel.json` exists for SPA routing
* Metadata is added in `index.html`
* Design feels premium, not childish

---

## 33. Suggested First Implementation Order

Build in this order:

1. Project setup
2. Tailwind setup
3. Global layout/background
4. Navbar and Footer
5. Home page hero
6. Proof bar
7. Featured plugins
8. Services
9. Process
10. Pricing
11. FAQ
12. About page
13. Contact page
14. EmailJS integration
15. Mobile responsiveness
16. Animations
17. Final polish
18. Vercel deployment

---

## 34. Important Design Reminder

This portfolio should not look like a normal résumé.

It should feel like a premium landing page for a focused Minecraft plugin developer.

The visitor should quickly understand:

```txt
This developer knows Minecraft servers.
This developer can build custom plugins.
This developer communicates professionally.
This developer is safe to contact for paid work.
```

The design should be clean, gray, premium, animated, and conversion-focused.
