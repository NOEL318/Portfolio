# Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
>
> **User preference:** Do NOT execute git commits. Each task ends with files staged/ready — the user commits manually.

**Goal:** Build Noel's portfolio (cyber-tech dark + vibrant gradients + organic animations) and deploy to Vercel.

**Architecture:** Vite + React 19 + TS SPA. 11 sections vertical scroll. Motion for animations, Lenis for smooth scroll, Resend (via Vercel Edge Function) for the contact form. shadcn/ui as component base.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind v4, shadcn/ui, Motion v12, Lenis, Resend, Sonner, Zod.

**Spec reference:** `docs/superpowers/specs/2026-04-22-portfolio-design.md`

---

## Phase 1 · Foundation

### Task 1: Install dependencies

**Files:** `package.json` (modify)

- [ ] **Step 1: Install runtime packages**

```bash
npm install motion lenis resend sonner zod
```

- [ ] **Step 2: Install simple-icons as SVG source**

```bash
npm install simple-icons
```

- [ ] **Step 3: Verify install**

```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 4: Stage changes** — files ready for user commit: `package.json`, `package-lock.json`.

---

### Task 2: Add shadcn components

**Files:** `src/components/ui/*` (created by shadcn CLI)

- [ ] **Step 1: Add shadcn components**

```bash
npx shadcn@latest add button input textarea badge card sonner
```

- [ ] **Step 2: Verify files exist**

```bash
ls src/components/ui/
```
Expected: `button.tsx`, `input.tsx`, `textarea.tsx`, `badge.tsx`, `card.tsx`, `sonner.tsx`.

- [ ] **Step 3: Files ready for commit.**

---

### Task 3: Design tokens in `src/index.css`

**Files:**
- Modify: `src/index.css`

- [ ] **Step 1: Add design-system CSS variables + keyframes** — replace the full file with this content:

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "@fontsource-variable/roboto";
@import "@fontsource-variable/jetbrains-mono";

@theme {
  --color-bg-primary: #08080f;
  --color-bg-surface: #0a0a14;
  --color-bg-elevated: #1a1a24;
  --color-text-primary: #ffffff;
  --color-text-secondary: #c0c0d0;
  --color-text-muted: #a0a0b8;
  --color-accent-pink: #ff5ea8;
  --color-accent-purple: #c471ed;
  --color-accent-cyan: #6ee7ff;
  --color-accent-green: #06d6a0;
  --color-accent-yellow: #ffd166;

  --font-sans: "Roboto Variable", system-ui, sans-serif;
  --font-mono: "JetBrains Mono Variable", ui-monospace, monospace;
}

html, body, #root {
  background: var(--color-bg-primary);
  color: var(--color-text-primary);
  font-family: var(--font-sans);
  min-height: 100%;
}

html {
  scroll-behavior: smooth;
}

/* ---- global keyframes ---- */
@keyframes shine {
  to { background-position: 200% center; }
}

@keyframes blink {
  50% { opacity: 0; }
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

@keyframes wave-roll {
  0%   { border-radius: 50% 60% 40% 50% / 55% 50% 50% 45%; }
  25%  { border-radius: 45% 50% 60% 45% / 50% 60% 40% 50%; }
  50%  { border-radius: 50% 45% 55% 60% / 45% 50% 50% 55%; }
  75%  { border-radius: 60% 50% 45% 50% / 50% 45% 60% 50%; }
  100% { border-radius: 50% 60% 40% 50% / 55% 50% 50% 45%; }
}

@keyframes blob-float {
  0%, 100% { margin-top: 0; }
  50% { margin-top: -16px; }
}

@keyframes mini-roll-a {
  0%,100% { border-radius: 52% 58% 42% 48% / 55% 48% 52% 45%; }
  25%  { border-radius: 45% 52% 58% 48% / 48% 55% 45% 52%; }
  50%  { border-radius: 48% 45% 52% 58% / 45% 48% 52% 55%; }
  75%  { border-radius: 58% 48% 45% 52% / 52% 45% 55% 48%; }
}

@keyframes mini-roll-b {
  0%,100% { border-radius: 55% 45% 55% 45% / 50% 55% 45% 50%; }
  50% { border-radius: 45% 55% 45% 55% / 55% 45% 50% 50%; }
}

@keyframes scroll-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 2: Verify build**

```bash
npm run build
```
Expected: build succeeds.

- [ ] **Step 3: Files ready for commit.**

---

### Task 4: Lenis smooth scroll setup

**Files:**
- Create: `src/lib/lenis.tsx`
- Modify: `src/main.tsx`

- [ ] **Step 1: Create LenisProvider**

```tsx
// src/lib/lenis.tsx
import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
```

- [ ] **Step 2: Wrap `main.tsx`** — replace content:

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { LenisProvider } from "./lib/lenis";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LenisProvider>
      <App />
    </LenisProvider>
  </StrictMode>
);
```

- [ ] **Step 3: Typecheck**

```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 4: Files ready for commit.**

---

### Task 5: Content data files

**Files:**
- Create: `src/data/content.ts`
- Create: `src/data/experience.ts`
- Create: `src/data/skills.ts`
- Create: `src/data/projects.ts`
- Create: `src/data/tech-logos.ts`

- [ ] **Step 1: Global content**

```ts
// src/data/content.ts
export const content = {
  hero: {
    name: "Noel",
    subtitle: "I build software that works.",
    description:
      "Ingeniero en Sistemas Computacionales · Arquitecto de software en Accurate Media.",
    location: "México 🇲🇽",
    status: "available" as const,
    ctas: {
      primary: { label: "Ver mi trabajo →", href: "#projects" },
      secondary: { label: "Contáctame", href: "#contact" },
    },
    navLinks: [
      { label: "./about", href: "#about" },
      { label: "./work", href: "#experience" },
      { label: "./skills", href: "#skills" },
      { label: "./contact", href: "#contact" },
    ],
  },
  terminal: [
    { cmd: "whoami", out: "Noel Rincón Anaya — Software Architect" },
    { cmd: "cat /now.txt", out: "IT Leader @ Accurate Media · Building AI chatbots + microservices" },
    { cmd: "ls ./education", out: "→ Universidad De Las Américas Puebla (2023-2027)" },
  ],
  status: {
    label: "NOW BUILDING",
    title: "AI chatbot con embeddings + MongoDB Vector Search",
    subtitle: "@ Accurate Media · 2025",
  },
  stats: [
    { value: "6+", label: "AÑOS CODEANDO", gradient: "from-pink-400 to-purple-500" },
    { value: "3", label: "EMPRESAS", gradient: "from-cyan-300 to-purple-500" },
    { value: "30+", label: "TECNOLOGÍAS", gradient: "from-yellow-300 to-pink-500" },
    { value: "∞", label: "GANAS DE APRENDER", gradient: "from-green-400 to-cyan-300" },
  ],
  companies: ["Accurate Media", "Banco Azteca", "UDLAP", "Grupo Salinas"],
  about: {
    age: 21,
    university: "UDLAP",
    bio:
      "Estudiante de Ingeniería en Sistemas Computacionales en UDLAP. Arquitecto de software en Accurate Media, ex-intern en Banco Azteca. Me obsesiona construir software que funcione — backend, frontend, infraestructura, lo que haga falta.",
    meta: ["📍 México", "🎂 21", "🎓 UDLAP'27"],
  },
  contact: {
    email: "noelrinaya318@gmail.com",
    github: "noel318",
    linkedin: "noel-rincon",
    phone: "+52 55 1234 8710",
    location: "México",
    status: "available",
  },
} as const;
```

- [ ] **Step 2: Experience**

```ts
// src/data/experience.ts
export type Role = {
  period: string;
  company: string;
  title: string;
  points: string[];
  color: "pink" | "purple" | "cyan";
};

export const experience: Role[] = [
  {
    period: "2025 — now",
    company: "Accurate Media",
    title: "IT Leader & Chief Software Architect",
    points: [
      "AI chatbots con MongoDB Vector Search y embeddings.",
      "Microservicios decentralizados (Spring Boot + Python).",
      "Docker Swarm · Docker Compose · VPS · CI/CD con GitHub Actions.",
      "Frontend React + Tailwind + shadcn/ui.",
      "Automatización de Apollo.io para data ingestion.",
    ],
    color: "pink",
  },
  {
    period: "2025",
    company: "Banco Azteca",
    title: "Backend & Architecture Intern",
    points: [
      "Spring Boot + Clean Architecture + SOLID + design patterns.",
      "Microservicios y REST APIs internas/externas.",
      "Kotlin con Koin para DI.",
      "AWS: EC2, ECR, S3, IAM.",
      "Tests JUnit.",
    ],
    color: "purple",
  },
  {
    period: "2023",
    company: "Banco Azteca",
    title: "Internship Web Developer",
    points: [
      "Full-stack web apps con Next.js + TypeScript.",
      "CMS propio con Sanity.",
      "Cloudinary para optimización de imágenes.",
    ],
    color: "cyan",
  },
];
```

- [ ] **Step 3: Skills**

```ts
// src/data/skills.ts
export type SkillCategory = {
  label: string;
  accent: string;
  tags: string[];
};

export const skills: SkillCategory[] = [
  {
    label: "FRONTEND",
    accent: "#61dafb",
    tags: ["React", "Next.js", "TypeScript", "Redux", "Tailwind", "shadcn/ui", "HTML5", "CSS3"],
  },
  {
    label: "BACKEND",
    accent: "#6db33f",
    tags: ["Spring Boot", "Java", "Node.js", "Express", "Python", "C++", "Kotlin", "SwiftUI"],
  },
  {
    label: "DEVOPS & CLOUD",
    accent: "#2496ed",
    tags: ["Docker", "AWS", "Vercel", "Linux", "GitHub Actions", "Git", "Docker Swarm"],
  },
  {
    label: "DATA & TOOLS",
    accent: "#00ed64",
    tags: ["MongoDB", "SQL", "Firebase", "Cloudinary", "Jest", "JUnit", "Postman", "Swagger"],
  },
];

export const learning = ["SOLID", "design patterns", "CI/CD", "AI-models training"];
```

- [ ] **Step 4: Projects**

```ts
// src/data/projects.ts
export type ProjectSize = "featured" | "tall" | "small";

export type Project = {
  name: string;
  description: string;
  tags: string[];
  accent: string;           // hex color
  repo: string;             // github url
  demo?: string;            // live url (optional)
  size: ProjectSize;
  labelPrefix: string;      // corner label (e.g. "E-COMMERCE", "JAVA GAME")
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Accesos UDLAP",
    description:
      "Sistema completo de control de accesos para UDLAP. Full-stack TypeScript, en desarrollo activo con 28 issues abiertas y deploy en producción.",
    tags: ["TypeScript", "React", "Vercel"],
    accent: "#ff5ea8",
    repo: "https://github.com/NOEL318/Accesos-UDLAP",
    demo: "https://accesos-udlap.vercel.app",
    size: "featured",
    labelPrefix: "FEATURED · LIVE",
    featured: true,
  },
  {
    name: "Pokemon Game",
    description: "Juego Pokemon completo en Java con OOP, mecánicas de combate, inventario y progresión.",
    tags: ["Java", "OOP", "Game"],
    accent: "#ed8d16",
    repo: "https://github.com/NOEL318/Pokemon-Game",
    size: "tall",
    labelPrefix: "JAVA GAME · 48MB",
  },
  {
    name: "Kotlin Movies App",
    description: "Android app con APIs externas, Firebase y Room DB, imágenes optimizadas.",
    tags: ["Kotlin", "Firebase"],
    accent: "#c471ed",
    repo: "https://github.com/NOEL318/KotlinMoviesApp",
    size: "small",
    labelPrefix: "ANDROID APP",
  },
  {
    name: "Flower Shop Pivechas",
    description: "E-commerce React con 21MB de código. Deploy en Vercel.",
    tags: ["React", "JS"],
    accent: "#6ee7ff",
    repo: "https://github.com/NOEL318/Flower-Shop-Pivechas",
    demo: "https://pivechas.vercel.app",
    size: "small",
    labelPrefix: "E-COMMERCE · LIVE",
  },
  {
    name: "Streaming Website",
    description: "Plataforma de video · 11MB, deploy live en Vercel.",
    tags: ["JS", "React"],
    accent: "#ff6b00",
    repo: "https://github.com/NOEL318/Streaming-Website",
    demo: "https://streaming-tan.vercel.app",
    size: "small",
    labelPrefix: "STREAMING · LIVE",
  },
  {
    name: "Walmart Clone",
    description: "Clon del e-commerce de Walmart. 10MB, deploy en Vercel.",
    tags: ["JS", "React"],
    accent: "#ffd166",
    repo: "https://github.com/NOEL318/Walmart",
    demo: "https://walmart-wine.vercel.app",
    size: "small",
    labelPrefix: "CLONE · LIVE",
  },
  {
    name: "Servicio Becario 2024",
    description: "Plataforma universitaria · 22MB, deploy activo.",
    tags: ["JS", "Next.js"],
    accent: "#818cf8",
    repo: "https://github.com/NOEL318/Servicio-Becario-2024",
    demo: "https://servicio-becario-2024.vercel.app",
    size: "small",
    labelPrefix: "UNIVERSITY · LIVE",
  },
  {
    name: "RISC-V Processor",
    description: "Procesador RISC-V diseñado en Verilog para FPGA DE10-Lite.",
    tags: ["Verilog", "FPGA"],
    accent: "#06d6a0",
    repo: "https://github.com/NOEL318/RISC-V",
    size: "small",
    labelPrefix: "HARDWARE · VERILOG",
  },
  {
    name: "Dijkstra Algorithm",
    description: "Visualizador del algoritmo Dijkstra en Python web.",
    tags: ["Python", "Viz"],
    accent: "#5a9bd4",
    repo: "https://github.com/NOEL318/Dijkstra-Algorithm",
    demo: "https://python-dijkstra.vercel.app",
    size: "small",
    labelPrefix: "ALGO · LIVE",
  },
  {
    name: "PetCare App",
    description: "iOS app para cuidadores de perros y su comunidad.",
    tags: ["Swift", "SwiftUI"],
    accent: "#ff2d55",
    repo: "https://github.com/NOEL318/PetCareApp",
    size: "small",
    labelPrefix: "iOS · SWIFT",
  },
  {
    name: "Sistema de Ventas",
    description: "Sistema de gestión de ventas en C++. 1 ⭐ en GitHub.",
    tags: ["C++"],
    accent: "#5a9bd4",
    repo: "https://github.com/NOEL318/SISTEMA-DE-VENTAS",
    size: "small",
    labelPrefix: "C++ · ★ 1",
  },
  {
    name: "Web Compiler",
    description: "Compilador web en Python, deploy en Vercel.",
    tags: ["Python", "Compiler"],
    accent: "#10b981",
    repo: "https://github.com/NOEL318/Web-Compiler",
    demo: "https://compilador-iota.vercel.app",
    size: "small",
    labelPrefix: "COMPILER · LIVE",
  },
];
```

- [ ] **Step 5: Tech logos**

```ts
// src/data/tech-logos.ts
// SVG paths via simple-icons. We use the slug and fetch the SVG at runtime via import.
// Colors from the official brand palettes.

export type TechLogo = {
  slug: string;            // simple-icons slug
  name: string;
  color: string;           // brand color
  size: number;            // px (container size)
  top: string;             // CSS position
  left?: string;
  right?: string;
  delay: number;           // animation delay (seconds)
  rotate: number;          // initial rotation (deg)
  anim: "floatA" | "floatB" | "floatC";
};

export const techLogos: TechLogo[] = [
  { slug: "react",        name: "React",       color: "#61dafb", size: 70, top: "14%", left: "7%",    delay: 0.0, rotate: -10, anim: "floatA" },
  { slug: "typescript",   name: "TypeScript",  color: "#3178c6", size: 62, top: "20%", right: "8%",   delay: 0.3, rotate: 15,  anim: "floatB" },
  { slug: "nextdotjs",    name: "Next.js",     color: "#ffffff", size: 54, top: "10%", left: "28%",   delay: 1.2, rotate: 20,  anim: "floatC" },
  { slug: "nodedotjs",    name: "Node.js",     color: "#68a063", size: 58, top: "16%", right: "26%",  delay: 0.5, rotate: -8,  anim: "floatA" },
  { slug: "springboot",   name: "Spring Boot", color: "#6db33f", size: 68, top: "58%", left: "4%",    delay: 0.0, rotate: -20, anim: "floatC" },
  { slug: "openjdk",      name: "Java",        color: "#ed8d16", size: 54, top: "46%", left: "18%",   delay: 0.8, rotate: 12,  anim: "floatB" },
  { slug: "docker",       name: "Docker",      color: "#2496ed", size: 74, top: "78%", right: "6%",   delay: 1.0, rotate: 12,  anim: "floatA" },
  { slug: "mongodb",      name: "MongoDB",     color: "#00ed64", size: 54, top: "38%", right: "22%",  delay: 0.5, rotate: -8,  anim: "floatB" },
  { slug: "tailwindcss",  name: "Tailwind",    color: "#38bdf8", size: 52, top: "62%", right: "28%",  delay: 0.8, rotate: -15, anim: "floatA" },
  { slug: "github",       name: "GitHub",      color: "#ffffff", size: 60, top: "70%", left: "10%",   delay: 1.4, rotate: 8,   anim: "floatC" },
  { slug: "amazonwebservices", name: "AWS",    color: "#ff9900", size: 56, top: "85%", left: "32%",   delay: 0.3, rotate: -5,  anim: "floatA" },
  { slug: "vercel",       name: "Vercel",      color: "#ffffff", size: 50, top: "68%", right: "18%",  delay: 0.9, rotate: -10, anim: "floatB" },
];
```

- [ ] **Step 6: Files ready for commit.**

---

## Phase 2 · Hooks & Utilities

### Task 6: Hooks (mouse, clipboard, in-view)

**Files:**
- Create: `src/hooks/useMousePosition.ts`
- Create: `src/hooks/useClipboard.ts`

- [ ] **Step 1: useMousePosition**

```ts
// src/hooks/useMousePosition.ts
import { useEffect, useState } from "react";

export function useMousePosition() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    function onMove(e: MouseEvent) {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;   // -1..1
      const y = (e.clientY / window.innerHeight - 0.5) * 2;  // -1..1
      setPos({ x, y });
    }
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return pos;
}
```

- [ ] **Step 2: useClipboard**

```ts
// src/hooks/useClipboard.ts
import { useCallback } from "react";
import { toast } from "sonner";

export function useClipboard() {
  return useCallback(async (text: string, label?: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label ?? "Copiado"}: ${text}`);
    } catch {
      toast.error("No se pudo copiar");
    }
  }, []);
}
```

- [ ] **Step 3: Typecheck**

```bash
npm run typecheck
```
Expected: PASS.

- [ ] **Step 4: Files ready for commit.**

---

### Task 7: Common components (GradientText, StatusPill, MonoLabel, SectionHeader)

**Files:**
- Create: `src/components/common/GradientText.tsx`
- Create: `src/components/common/StatusPill.tsx`
- Create: `src/components/common/MonoLabel.tsx`
- Create: `src/components/common/SectionHeader.tsx`

- [ ] **Step 1: GradientText**

```tsx
// src/components/common/GradientText.tsx
import { cn } from "@/lib/utils";

export function GradientText({
  children,
  className,
  animate = true,
}: { children: React.ReactNode; className?: string; animate?: boolean }) {
  return (
    <span
      className={cn(
        "bg-gradient-to-r from-[#ff5ea8] via-[#c471ed] to-[#6ee7ff] bg-clip-text text-transparent",
        animate && "bg-[length:200%_auto] [animation:shine_4s_linear_infinite]",
        className
      )}
    >
      {children}
    </span>
  );
}
```

- [ ] **Step 2: StatusPill**

```tsx
// src/components/common/StatusPill.tsx
export function StatusPill({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#6ee7ff]/30 bg-[#6ee7ff]/10 px-3.5 py-1.5 backdrop-blur">
      <span className="h-1.5 w-1.5 rounded-full bg-[#6ee7ff] shadow-[0_0_10px_#6ee7ff] [animation:pulse-dot_2s_ease-in-out_infinite]" />
      <span className="font-mono text-[11px] tracking-[0.05em] text-[#6ee7ff]">{children}</span>
    </div>
  );
}
```

- [ ] **Step 3: MonoLabel**

```tsx
// src/components/common/MonoLabel.tsx
import { cn } from "@/lib/utils";

export function MonoLabel({
  children,
  className,
  color = "cyan",
}: { children: React.ReactNode; className?: string; color?: "cyan" | "pink" | "green" }) {
  const map = { cyan: "text-[#6ee7ff]", pink: "text-[#ff5ea8]", green: "text-[#06d6a0]" };
  return (
    <div className={cn("font-mono text-[11px] tracking-[0.15em] uppercase", map[color], className)}>
      {children}
    </div>
  );
}
```

- [ ] **Step 4: SectionHeader**

```tsx
// src/components/common/SectionHeader.tsx
import { GradientText } from "./GradientText";
import { MonoLabel } from "./MonoLabel";

export function SectionHeader({
  tag,
  title,
  highlight,
  centered = true,
}: { tag: string; title: string; highlight?: string; centered?: boolean }) {
  return (
    <div className={centered ? "text-center" : ""}>
      <MonoLabel>{tag}</MonoLabel>
      <h2 className="mt-2 text-4xl font-black tracking-[-0.04em] md:text-5xl lg:text-[52px]">
        {title} {highlight && <GradientText>{highlight}</GradientText>}
      </h2>
    </div>
  );
}
```

- [ ] **Step 5: Typecheck**

```bash
npm run typecheck
```
Expected: PASS.

- [ ] **Step 6: Files ready for commit.**

---

## Phase 3 · Hero

### Task 8: Navbar

**Files:**
- Create: `src/components/layout/Navbar.tsx`

- [ ] **Step 1: Create Navbar**

```tsx
// src/components/layout/Navbar.tsx
import { content } from "@/data/content";

export function Navbar() {
  return (
    <nav className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-5 md:px-10">
      <div className="font-mono text-[13px] font-semibold">
        <span className="text-[#6ee7ff]">&gt;</span> noel.dev
      </div>
      <div className="hidden gap-7 font-mono text-[13px] text-[#a0a0b8] md:flex">
        {content.hero.navLinks.map((link) => (
          <a key={link.href} href={link.href} className="transition-colors hover:text-white">
            {link.label}
          </a>
        ))}
      </div>
      <a
        href="/cv.pdf"
        className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs text-white backdrop-blur transition-colors hover:bg-white/10"
      >
        resume.pdf ↗
      </a>
    </nav>
  );
}
```

- [ ] **Step 2: Files ready for commit.**

---

### Task 9: FloatingLogo component + keyframes

**Files:**
- Create: `src/components/hero/FloatingLogo.tsx`
- Modify: `src/index.css` (add floatA/B/C keyframes)

- [ ] **Step 1: Add float keyframes to `src/index.css`** — append at the end of the file (before the reduced-motion block):

```css
@keyframes floatA {
  0%,100% { transform: translateY(0) rotate(var(--rot, 0deg)); }
  50% { transform: translateY(-20px) rotate(calc(var(--rot, 0deg) + 6deg)); }
}
@keyframes floatB {
  0%,100% { transform: translateY(0) rotate(var(--rot, 0deg)); }
  50% { transform: translateY(-25px) rotate(calc(var(--rot, 0deg) + 7deg)); }
}
@keyframes floatC {
  0%,100% { transform: translateY(0) rotate(var(--rot, 0deg)); }
  50% { transform: translateY(-18px) rotate(calc(var(--rot, 0deg) - 10deg)); }
}
```

- [ ] **Step 2: Create FloatingLogo**

```tsx
// src/components/hero/FloatingLogo.tsx
import { motion } from "motion/react";
import type { TechLogo } from "@/data/tech-logos";
import { useMousePosition } from "@/hooks/useMousePosition";

export function FloatingLogo({ logo, parallaxStrength = 15 }: { logo: TechLogo; parallaxStrength?: number }) {
  const { x, y } = useMousePosition();
  // fetch svg from simple-icons dynamically
  const svgUrl = `https://cdn.jsdelivr.net/npm/simple-icons@13/icons/${logo.slug}.svg`;

  return (
    <motion.div
      className="absolute flex items-center justify-center rounded-2xl backdrop-blur"
      style={{
        top: logo.top,
        left: logo.left,
        right: logo.right,
        width: logo.size,
        height: logo.size,
        background: `radial-gradient(circle at 30% 30%, ${logo.color}22, rgba(10,10,20,0.9))`,
        border: `1px solid ${logo.color}40`,
        boxShadow: `0 20px 40px -10px ${logo.color}55`,
        ["--rot" as never]: `${logo.rotate}deg`,
        animation: `${logo.anim} ${6 + logo.delay}s ease-in-out ${logo.delay}s infinite`,
      }}
      animate={{ x: x * parallaxStrength, y: y * parallaxStrength }}
      transition={{ type: "spring", stiffness: 50, damping: 20 }}
    >
      <img
        src={svgUrl}
        alt={logo.name}
        width={logo.size * 0.5}
        height={logo.size * 0.5}
        style={{ filter: `brightness(0) saturate(100%) invert(1)`, opacity: 0.95 }}
      />
    </motion.div>
  );
}
```

- [ ] **Step 3: Typecheck**

```bash
npm run typecheck
```
Expected: PASS.

- [ ] **Step 4: Files ready for commit.**

---

### Task 10: Hero section

**Files:**
- Create: `src/components/sections/Hero.tsx`

- [ ] **Step 1: Create Hero section**

```tsx
// src/components/sections/Hero.tsx
import { Navbar } from "@/components/layout/Navbar";
import { FloatingLogo } from "@/components/hero/FloatingLogo";
import { GradientText } from "@/components/common/GradientText";
import { StatusPill } from "@/components/common/StatusPill";
import { techLogos } from "@/data/tech-logos";
import { content } from "@/data/content";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[640px] overflow-hidden bg-[#08080f]">
      {/* grid bg */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(rgba(120,220,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(120,220,255,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at center, black 20%, transparent 80%)",
        }}
      />
      {/* center glow */}
      <div
        className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[40px]"
        style={{ background: "radial-gradient(circle, rgba(110,231,255,0.10) 0%, transparent 60%)" }}
      />

      {/* floating logos */}
      {techLogos.map((logo) => (
        <FloatingLogo key={logo.slug} logo={logo} />
      ))}

      <Navbar />

      {/* center content */}
      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <div className="max-w-3xl text-center">
          <div className="mb-6">
            <StatusPill>available · {content.hero.location}</StatusPill>
          </div>
          <h1 className="text-5xl font-black leading-[0.95] tracking-[-0.04em] text-white md:text-7xl">
            Hey, soy <GradientText>{content.hero.name}</GradientText> 👋
          </h1>
          <h2 className="mt-2 text-4xl font-extrabold leading-none tracking-[-0.03em] text-white md:text-[52px]">
            <span className="italic font-medium text-[#a0a0b8]">I build</span> software{" "}
            <span className="italic font-medium text-[#a0a0b8]">that works.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm text-[#a0a0b8] md:text-base">
            {content.hero.description}
          </p>
          <div className="mt-7 flex justify-center gap-3">
            <a
              href={content.hero.ctas.primary.href}
              className="rounded-xl bg-gradient-to-br from-[#ff5ea8] to-[#c471ed] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(196,113,237,0.35)]"
            >
              {content.hero.ctas.primary.label}
            </a>
            <a
              href={content.hero.ctas.secondary.href}
              className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur hover:bg-white/10"
            >
              {content.hero.ctas.secondary.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Mount in App.tsx** — replace `src/App.tsx`:

```tsx
import { Hero } from "@/components/sections/Hero";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  return (
    <main>
      <Hero />
      <Toaster theme="dark" position="bottom-right" />
    </main>
  );
}
```

- [ ] **Step 3: Run dev server and verify**

```bash
npm run dev
```
Open http://localhost:5173 — verify hero renders with logos floating, title shines, nav visible.

- [ ] **Step 4: Files ready for commit.**

---

## Phase 4 · Sections under Hero (02-05)

### Task 11: TerminalIntro section

**Files:**
- Create: `src/components/sections/TerminalIntro.tsx`

- [ ] **Step 1: Create component**

```tsx
// src/components/sections/TerminalIntro.tsx
import { motion } from "motion/react";
import { content } from "@/data/content";

export function TerminalIntro() {
  return (
    <section className="relative bg-[#08080f] px-4 py-16 md:py-24">
      <div className="mx-auto max-w-3xl rounded-2xl border border-[#6ee7ff]/20 bg-[#0a0a14] p-6 font-mono text-sm leading-loose md:p-8">
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          <span className="ml-auto text-[10px] text-[#a0a0b8]">~/noel</span>
        </div>
        {content.terminal.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 4 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.4, duration: 0.3 }}
          >
            <div className="text-[#a0a0b8]">
              <span className="text-[#6ee7ff]">noel@macbook</span>
              <span>:</span>
              <span className="text-[#c471ed]">~</span>
              <span>$ {line.cmd}</span>
            </div>
            <div className="mt-1 ml-3 text-white">{line.out}</div>
            <div className="h-3" />
          </motion.div>
        ))}
        <div className="text-[#a0a0b8]">
          <span className="text-[#6ee7ff]">noel@macbook</span>:<span className="text-[#c471ed]">~</span>$
          <span className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 bg-[#6ee7ff] [animation:blink_1s_step-end_infinite]" />
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Mount in App.tsx** — add `<TerminalIntro />` after `<Hero />`.

- [ ] **Step 3: Verify in dev server.**

- [ ] **Step 4: Files ready for commit.**

---

### Task 12: StatusCard section

**Files:**
- Create: `src/components/sections/StatusCard.tsx`

- [ ] **Step 1: Create component**

```tsx
// src/components/sections/StatusCard.tsx
import { content } from "@/data/content";

export function StatusCard() {
  return (
    <section className="relative bg-[#08080f] px-4 py-8 md:py-12">
      <div className="mx-auto flex max-w-3xl items-center gap-4 rounded-2xl border border-[#06d6a0]/25 bg-gradient-to-br from-[#06d6a0]/10 to-[#6ee7ff]/5 p-5 md:p-6">
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#06d6a0] to-[#6ee7ff] text-xl">
          ⚡
        </div>
        <div className="flex-1">
          <div className="font-mono text-[10px] tracking-[0.15em] text-[#06d6a0]">
            {content.status.label}
          </div>
          <div className="mt-1 text-sm font-semibold text-white md:text-base">
            {content.status.title}
          </div>
          <div className="mt-0.5 text-xs text-[#a0a0b8]">{content.status.subtitle}</div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Mount in App.tsx** — add `<StatusCard />` after `<TerminalIntro />`.

- [ ] **Step 3: Files ready for commit.**

---

### Task 13: Stats section (animated counters)

**Files:**
- Create: `src/components/sections/Stats.tsx`

- [ ] **Step 1: Create component**

```tsx
// src/components/sections/Stats.tsx
import { motion } from "motion/react";
import { content } from "@/data/content";

export function Stats() {
  return (
    <section className="relative bg-[#08080f] px-4 py-14 md:py-20">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-4 md:gap-4">
        {content.stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="text-center"
          >
            <div className={`bg-gradient-to-br ${stat.gradient} bg-clip-text text-5xl font-black leading-none text-transparent md:text-[52px]`}>
              {stat.value}
            </div>
            <div className="mt-2 font-mono text-[10px] tracking-[0.1em] text-[#a0a0b8]">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Mount in App.tsx** — add `<Stats />` after StatusCard.

- [ ] **Step 3: Files ready for commit.**

---

### Task 14: Companies section

**Files:**
- Create: `src/components/sections/Companies.tsx`

- [ ] **Step 1: Create component**

```tsx
// src/components/sections/Companies.tsx
import { MonoLabel } from "@/components/common/MonoLabel";
import { content } from "@/data/content";

export function Companies() {
  return (
    <section className="relative border-y border-white/5 bg-[#08080f] px-4 py-10 md:py-14">
      <div className="mx-auto max-w-5xl text-center">
        <MonoLabel>// where I've worked & studied</MonoLabel>
        <div className="mt-6 flex flex-wrap items-center justify-around gap-6 md:gap-10">
          <div className="text-xl font-extrabold tracking-tight text-white md:text-2xl">
            Accurate<span className="text-[#ff5ea8]">.</span>Media
          </div>
          <div className="font-serif text-xl italic font-black text-white md:text-2xl">
            Banco Azteca
          </div>
          <div className="text-xl font-extrabold text-white md:text-2xl">
            UDLAP <span className="text-[#6ee7ff]">◆</span>
          </div>
          <div className="font-mono text-xl font-bold text-white md:text-2xl">
            Grupo Salinas
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Mount in App.tsx** — add `<Companies />` after Stats.

- [ ] **Step 3: Files ready for commit.**

---

## Phase 5 · About (blob wave)

### Task 15: MiniBubble component

**Files:**
- Create: `src/components/about/MiniBubble.tsx`

- [ ] **Step 1: Create component**

```tsx
// src/components/about/MiniBubble.tsx
import { motion } from "motion/react";
import { useMousePosition } from "@/hooks/useMousePosition";

export type MiniBubbleProps = {
  size: number;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  colorFrom: string;
  colorMid: string;
  colorTo: string;
  variant: "a" | "b";
  delay?: number;
  parallax?: number;
};

export function MiniBubble(p: MiniBubbleProps) {
  const { x, y } = useMousePosition();
  const morphDur = p.variant === "a" ? 11 : 9;
  const floatDur = 6 + (p.delay ?? 0);

  return (
    <motion.div
      className="absolute"
      style={{
        top: p.top,
        bottom: p.bottom,
        left: p.left,
        right: p.right,
        width: p.size,
        height: p.size,
        background: `radial-gradient(circle at 30% 30%, ${p.colorFrom}, ${p.colorMid} 60%, ${p.colorTo})`,
        boxShadow: `0 ${p.size / 5}px ${p.size / 2}px ${p.colorMid}55, inset ${-p.size / 10}px ${-p.size / 10}px ${p.size / 5}px rgba(0,0,0,0.2)`,
        animation: `mini-roll-${p.variant} ${morphDur}s ease-in-out infinite ${p.delay ?? 0}s, blob-float ${floatDur}s ease-in-out infinite`,
      }}
      animate={{ x: x * (p.parallax ?? 8), y: y * (p.parallax ?? 8) }}
      transition={{ type: "spring", stiffness: 50, damping: 20 }}
    />
  );
}
```

- [ ] **Step 2: Typecheck.**

- [ ] **Step 3: Files ready for commit.**

---

### Task 16: PhotoBlob component

**Files:**
- Create: `src/components/about/PhotoBlob.tsx`
- Create placeholder: `public/me.jpg` (optional — user provides)

- [ ] **Step 1: Create PhotoBlob**

```tsx
// src/components/about/PhotoBlob.tsx
import { motion } from "motion/react";
import { useMousePosition } from "@/hooks/useMousePosition";

export function PhotoBlob({ src = "/me.jpg", alt = "Noel" }: { src?: string; alt?: string }) {
  const { x, y } = useMousePosition();
  return (
    <motion.div
      className="relative mx-auto aspect-square w-[260px] p-[5px] shadow-[0_30px_80px_-10px_rgba(196,113,237,0.5),0_0_60px_rgba(110,231,255,0.2)] md:w-[290px]"
      style={{
        background: "linear-gradient(135deg, #ff5ea8, #c471ed 40%, #6ee7ff 80%, #06d6a0)",
        animation: "wave-roll 13s ease-in-out infinite, blob-float 9s ease-in-out infinite",
      }}
      animate={{ x: x * 10, y: y * 10 }}
      transition={{ type: "spring", stiffness: 50, damping: 20 }}
    >
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden text-6xl text-white/40"
        style={{
          background: "radial-gradient(circle at 35% 30%, #4a3a5a 0%, #1a1a24 70%)",
          borderRadius: "inherit",
        }}
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          onError={(e) => ((e.currentTarget.style.display = "none"))}
        />
        {/* shine */}
        <div
          className="pointer-events-none absolute left-[12%] top-[8%] h-[28%] w-[40%]"
          style={{ background: "radial-gradient(ellipse, rgba(255,255,255,0.25), transparent 70%)" }}
        />
      </div>
    </motion.div>
  );
}
```

- [ ] **Step 2: Typecheck.**

- [ ] **Step 3: Files ready for commit.**

---

### Task 17: About section

**Files:**
- Create: `src/components/sections/About.tsx`

- [ ] **Step 1: Create About**

```tsx
// src/components/sections/About.tsx
import { PhotoBlob } from "@/components/about/PhotoBlob";
import { MiniBubble } from "@/components/about/MiniBubble";
import { MonoLabel } from "@/components/common/MonoLabel";
import { GradientText } from "@/components/common/GradientText";
import { content } from "@/data/content";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#08080f] px-4 py-24 md:py-32">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(120,220,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(120,220,255,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 85%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* left: blob with mini bubbles */}
        <div className="relative min-h-[480px]">
          <MiniBubble size={58} top="6%"  left="14%"  colorFrom="#ffcacd" colorMid="#ff5ea8" colorTo="#c2185b" variant="a" delay={0} />
          <MiniBubble size={40} top="14%" left="58%"  colorFrom="#b8f3ff" colorMid="#4dd0e1" colorTo="#0097a7" variant="b" delay={0.5} />
          <MiniBubble size={70} bottom="8%" left="8%" colorFrom="#fff3b0" colorMid="#ffd166" colorTo="#f59e0b" variant="a" delay={1} />
          <MiniBubble size={48} bottom="4%" right="18%" colorFrom="#d4b3ff" colorMid="#c471ed" colorTo="#7e22ce" variant="b" delay={0.3} />
          <MiniBubble size={56} top="46%" right="4%" colorFrom="#a8edc9" colorMid="#06d6a0" colorTo="#047857" variant="a" delay={0.8} />
          <MiniBubble size={30} top="12%" right="8%" colorFrom="#ffd4a8" colorMid="#ff9a56" colorTo="#c2410c" variant="b" />
          <MiniBubble size={24} top="38%" left="4%" colorFrom="#ffcacd" colorMid="#ff758c" colorTo="#c2185b" variant="a" delay={1.2} />
          <MiniBubble size={22} top="2%"  left="48%"  colorFrom="#c4f0ff" colorMid="#6ee7ff" colorTo="#0097a7" variant="b" />

          <div className="relative z-10 flex h-full items-center justify-center">
            <PhotoBlob />
          </div>
        </div>

        {/* right: text */}
        <div>
          <div className="mb-4 inline-flex rounded-full border border-[#6ee7ff]/30 bg-[#6ee7ff]/10 px-3 py-1">
            <MonoLabel>// about me</MonoLabel>
          </div>
          <h2 className="text-4xl font-black leading-none tracking-[-0.03em] text-white md:text-[38px]">
            {content.about.age} años ·{" "}
            <GradientText>built for code.</GradientText>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#c0c0d0] md:text-base">
            {content.about.bio}
          </p>
          <div className="mt-6 flex gap-4 font-mono text-[11px] text-[#a0a0b8]">
            {content.about.meta.map((m) => <span key={m}>{m}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Mount in App.tsx** — add `<About />` after `<Companies />`.

- [ ] **Step 3: Verify dev server — confirm blob morphs smoothly, bubbles float.**

- [ ] **Step 4: Files ready for commit.**

---

## Phase 6 · Experience & Skills

### Task 18: Experience (vertical timeline)

**Files:**
- Create: `src/components/sections/Experience.tsx`

- [ ] **Step 1: Create Experience**

```tsx
// src/components/sections/Experience.tsx
import { motion } from "motion/react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { experience, type Role } from "@/data/experience";

const colorMap: Record<Role["color"], string> = {
  pink: "#ff5ea8",
  purple: "#c471ed",
  cyan: "#6ee7ff",
};

export function Experience() {
  return (
    <section id="experience" className="relative bg-[#08080f] px-4 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeader tag="// experience" title="Where I've" highlight="built stuff." />

        <div className="mt-14 flex gap-8 md:gap-12">
          {/* line with dots */}
          <div className="relative w-10 flex-shrink-0">
            <motion.div
              className="absolute left-[19px] top-2 w-0.5 bg-gradient-to-b from-[#ff5ea8] via-[#c471ed] to-[#6ee7ff]"
              initial={{ height: 0 }}
              whileInView={{ height: "calc(100% - 1rem)" }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
            {experience.map((role, i) => (
              <motion.div
                key={i}
                className="absolute h-4 w-4 rounded-full"
                style={{
                  top: `${i * 220 + 8}px`,
                  left: "12px",
                  background: colorMap[role.color],
                  boxShadow: `0 0 15px ${colorMap[role.color]}`,
                }}
                initial={{ scale: 0 }}
                whileInView={{ scale: [0, 1.3, 1] }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.3, duration: 0.5 }}
              />
            ))}
          </div>

          {/* roles */}
          <div className="flex flex-1 flex-col gap-12">
            {experience.map((role, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-white md:text-xl">{role.title}</h3>
                  <span className="font-mono text-xs text-[#6ee7ff]">{role.period}</span>
                </div>
                <div className="mt-1 text-sm font-semibold" style={{ color: colorMap[role.color] }}>
                  {role.company}
                </div>
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#a0a0b8] md:text-sm">
                  {role.points.map((p, j) => (
                    <li key={j} className="pl-3 relative">
                      <span className="absolute left-0 top-[0.5em] h-1 w-1 rounded-full bg-[#a0a0b8]/40" />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Mount `<Experience />` in App.tsx after About.**

- [ ] **Step 3: Files ready for commit.**

---

### Task 19: Skills (4-category bento)

**Files:**
- Create: `src/components/sections/Skills.tsx`

- [ ] **Step 1: Create Skills**

```tsx
// src/components/sections/Skills.tsx
import { motion } from "motion/react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { skills, learning } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="relative bg-[#08080f] px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader tag="// skills" title="Full-stack," highlight="full-throttle." />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border p-5"
              style={{
                background: `linear-gradient(135deg, ${cat.accent}14, rgba(10,10,15,0.5))`,
                borderColor: `${cat.accent}55`,
              }}
            >
              <div className="font-mono text-[10px] tracking-[0.15em]" style={{ color: cat.accent }}>
                {cat.label}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {cat.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md px-2 py-1 font-mono text-[11px]"
                    style={{ background: `${cat.accent}18`, color: "#e0e0e8" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center font-mono text-[11px] text-[#a0a0b8]">
          // learning: {learning.join(" · ")}
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Mount `<Skills />` in App.tsx after Experience.**

- [ ] **Step 3: Files ready for commit.**

---

## Phase 7 · Projects

### Task 20: ProjectCard component

**Files:**
- Create: `src/components/projects/ProjectCard.tsx`

- [ ] **Step 1: Create ProjectCard**

```tsx
// src/components/projects/ProjectCard.tsx
import { motion } from "motion/react";
import type { Project } from "@/data/projects";

const sizeClass: Record<Project["size"], string> = {
  featured: "md:col-span-2 md:row-span-2",
  tall: "md:row-span-2",
  small: "",
};

export function ProjectCard({ project }: { project: Project }) {
  const { accent } = project;
  return (
    <motion.a
      href={project.demo ?? project.repo}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className={`relative overflow-hidden rounded-2xl border p-4 md:p-5 ${sizeClass[project.size]}`}
      style={{
        background: `linear-gradient(135deg, ${accent}1f, rgba(10,10,15,0.5))`,
        borderColor: `${accent}55`,
        minHeight: project.size === "small" ? 160 : 180,
      }}
    >
      {project.featured && (
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-[40px]"
          style={{ background: `radial-gradient(circle, ${accent}55, transparent)` }}
        />
      )}

      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="flex items-start justify-between">
            <span
              className="font-mono text-[9px] font-semibold tracking-[0.1em]"
              style={{ color: accent }}
            >
              {project.labelPrefix}
            </span>
            <span className="text-xs text-[#a0a0b8]">↗</span>
          </div>
          <h3
            className={`mt-2 font-bold leading-tight text-white ${
              project.size === "featured" ? "text-2xl md:text-3xl font-black tracking-tight" :
              project.size === "tall" ? "text-xl font-extrabold" : "text-base"
            }`}
          >
            {project.name}
          </h3>
          <p
            className={`mt-2 leading-relaxed text-[#a0a0b8] ${
              project.size === "featured" ? "text-sm" : "text-xs"
            }`}
          >
            {project.description}
          </p>
        </div>
        <div className="mt-3 flex flex-wrap gap-1">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded px-1.5 py-0.5 font-mono text-[9px] text-[#ccc]"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}
```

- [ ] **Step 2: Typecheck.**

- [ ] **Step 3: Files ready for commit.**

---

### Task 21: Projects section (bento grid)

**Files:**
- Create: `src/components/sections/Projects.tsx`

- [ ] **Step 1: Create Projects**

```tsx
// src/components/sections/Projects.tsx
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="relative bg-[#08080f] px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader tag="// selected work" title="Projects" highlight="I'm proud of." />

        <div className="mt-12 grid gap-3 md:grid-cols-4 md:auto-rows-[160px]">
          {projects.map((p) => (
            <ProjectCard key={p.name} project={p} />
          ))}
          {/* CTA banner full-width */}
          <a
            href="https://github.com/NOEL318"
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-full flex items-center justify-between rounded-2xl border border-white/10 bg-gradient-to-r from-[#ff5ea8]/10 via-[#c471ed]/10 to-[#6ee7ff]/5 p-4 md:p-5"
          >
            <div>
              <div className="font-mono text-[11px] text-[#a0a0b8]">// there's more on GitHub</div>
              <div className="mt-1 text-sm font-bold text-white md:text-base">
                20+ repos públicos · Android, iOS, web, hardware, algoritmos
              </div>
            </div>
            <span className="whitespace-nowrap rounded-xl bg-gradient-to-br from-[#ff5ea8] to-[#c471ed] px-4 py-2 font-mono text-xs font-bold text-white">
              github.com/NOEL318 ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Mount `<Projects />` in App.tsx after Skills.**

- [ ] **Step 3: Verify dev server — confirm bento spans look correct.**

- [ ] **Step 4: Files ready for commit.**

---

## Phase 8 · Contact

### Task 22: ContactTerminal component

**Files:**
- Create: `src/components/contact/ContactTerminal.tsx`

- [ ] **Step 1: Create component**

```tsx
// src/components/contact/ContactTerminal.tsx
import { useClipboard } from "@/hooks/useClipboard";
import { content } from "@/data/content";

export function ContactTerminal() {
  const copy = useClipboard();
  const c = content.contact;

  return (
    <div className="rounded-2xl border border-[#6ee7ff]/20 bg-[#0a0a14] p-5 font-mono text-xs leading-[1.9] md:p-6">
      <div className="mb-3 flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
        <span className="ml-auto text-[10px] text-[#a0a0b8]">contact.json</span>
      </div>

      <div className="text-[#a0a0b8]">
        <span className="text-[#6ee7ff]">~</span>$ cat contact.json
      </div>
      <div className="mt-1 text-white">{"{"}</div>

      <Row k="email"    v={c.email}    copy={(v) => copy(v, "Email")} />
      <Row k="github"   v={c.github}   copy={(v) => copy(`https://github.com/${v}`, "GitHub")} />
      <Row k="linkedin" v={c.linkedin} copy={(v) => copy(`https://linkedin.com/in/${v}`, "LinkedIn")} />
      <Row k="phone"    v={c.phone}    copy={(v) => copy(v, "Phone")} />
      <Row k="location" v={c.location} />

      <div className="ml-3 text-white">
        <span className="text-[#ff5ea8]">&quot;status&quot;</span>:{"  "}
        <span className="text-[#06d6a0]">&quot;{c.status}&quot;</span>{" "}
        <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-[#06d6a0] shadow-[0_0_8px_#06d6a0]" />
      </div>
      <div className="text-white">{"}"}</div>

      <div className="mt-3 text-[#a0a0b8]">
        <span className="text-[#6ee7ff]">~</span>${" "}
        <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-[#6ee7ff] [animation:blink_1s_step-end_infinite]" />
      </div>

      <div className="mt-3 border-t border-white/5 pt-3 text-[10px] tracking-wide text-[#a0a0b8]">
        // click en cualquier valor para copiar
      </div>
    </div>
  );
}

function Row({ k, v, copy }: { k: string; v: string; copy?: (v: string) => void }) {
  const clickable = Boolean(copy);
  return (
    <div className="ml-3 text-white">
      <span className="text-[#ff5ea8]">&quot;{k}&quot;</span>:{"  "}
      <button
        type="button"
        onClick={() => copy?.(v)}
        disabled={!clickable}
        className={
          clickable
            ? "text-[#ffd166] underline decoration-[#ffd166]/30 underline-offset-2 hover:decoration-[#ffd166]"
            : "text-[#ffd166]"
        }
      >
        &quot;{v}&quot;
      </button>
      ,
    </div>
  );
}
```

- [ ] **Step 2: Typecheck.**

- [ ] **Step 3: Files ready for commit.**

---

### Task 23: Resend Edge Function

**Files:**
- Create: `api/contact.ts` (Vercel serverless function — at repo root)
- Create: `src/lib/contact-schema.ts`

- [ ] **Step 1: Shared Zod schema**

```ts
// src/lib/contact-schema.ts
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Nombre muy corto").max(80),
  email: z.string().email("Email inválido"),
  message: z.string().min(10, "Mensaje muy corto").max(1000),
});

export type ContactInput = z.infer<typeof contactSchema>;
```

- [ ] **Step 2: Vercel function**

```ts
// api/contact.ts
import { Resend } from "resend";
import { contactSchema } from "../src/lib/contact-schema";

export const config = { runtime: "edge" };

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return json({ error: parsed.error.issues[0].message }, 400);
  }

  const { name, email, message } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? "noelrinaya318@gmail.com";
  if (!apiKey) return json({ error: "RESEND_API_KEY not configured" }, 500);

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: "Portfolio <onboarding@resend.dev>",
    to,
    replyTo: email,
    subject: `[Portfolio] Nuevo mensaje de ${name}`,
    html: `
      <h2>Nuevo mensaje del portfolio</h2>
      <p><strong>De:</strong> ${escape(name)} &lt;${escape(email)}&gt;</p>
      <hr />
      <p style="white-space:pre-wrap">${escape(message)}</p>
    `,
  });

  if (error) return json({ error: error.message }, 500);
  return json({ ok: true });
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function escape(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!)
  );
}
```

- [ ] **Step 3: Typecheck**

```bash
npm run typecheck
```
Expected: PASS.

- [ ] **Step 4: Files ready for commit.**

---

### Task 24: ContactForm component

**Files:**
- Create: `src/components/contact/ContactForm.tsx`

- [ ] **Step 1: Create ContactForm**

```tsx
// src/components/contact/ContactForm.tsx
import { useState } from "react";
import { toast } from "sonner";
import { contactSchema } from "@/lib/contact-schema";
import { MonoLabel } from "@/components/common/MonoLabel";

export function ContactForm() {
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error ?? "Error enviando");
      toast.success("¡Mensaje enviado! Respondo en <24h.");
      e.currentTarget.reset();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error enviando");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-white/10 p-5 backdrop-blur md:p-6"
      style={{ background: "linear-gradient(135deg, rgba(255,94,168,0.06), rgba(110,231,255,0.03))" }}
    >
      <MonoLabel color="pink">// or send a message</MonoLabel>

      <Field label="NAME" name="name" placeholder="Tu nombre..." />
      <Field label="EMAIL" name="email" type="email" placeholder="tu@email.com" />
      <Field label="MESSAGE" name="message" as="textarea" placeholder="Cuéntame..." />

      <button
        type="submit"
        disabled={loading}
        className="mt-4 w-full rounded-xl bg-gradient-to-br from-[#ff5ea8] to-[#c471ed] px-4 py-3 text-sm font-bold text-white shadow-[0_10px_25px_rgba(196,113,237,0.35)] disabled:opacity-60"
      >
        {loading ? "Enviando..." : "Send message →"}
      </button>
    </form>
  );
}

function Field(props: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  as?: "input" | "textarea";
}) {
  const baseCls =
    "mt-1.5 w-full rounded-xl border border-white/10 bg-black/35 px-3.5 py-2.5 text-sm text-white placeholder:text-[#808090] focus:border-[#6ee7ff]/40 focus:outline-none focus:ring-2 focus:ring-[#6ee7ff]/20";
  return (
    <label className="mt-3 block">
      <div className="font-mono text-[10px] tracking-[0.1em] text-[#a0a0b8]">{props.label}</div>
      {props.as === "textarea" ? (
        <textarea name={props.name} placeholder={props.placeholder} rows={4} className={baseCls} />
      ) : (
        <input
          name={props.name}
          type={props.type ?? "text"}
          placeholder={props.placeholder}
          className={baseCls}
        />
      )}
    </label>
  );
}
```

- [ ] **Step 2: Typecheck.**

- [ ] **Step 3: Files ready for commit.**

---

### Task 25: Contact section assembly

**Files:**
- Create: `src/components/sections/Contact.tsx`

- [ ] **Step 1: Create Contact**

```tsx
// src/components/sections/Contact.tsx
import { ContactTerminal } from "@/components/contact/ContactTerminal";
import { ContactForm } from "@/components/contact/ContactForm";
import { GradientText } from "@/components/common/GradientText";
import { MonoLabel } from "@/components/common/MonoLabel";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#08080f] px-4 py-24 md:py-32">
      <div
        className="absolute left-1/2 top-[30%] h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 blur-[50px]"
        style={{ background: "radial-gradient(ellipse, rgba(196,113,237,0.15), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-5xl">
        <div className="text-center">
          <div className="mb-5 inline-flex rounded-full border border-[#6ee7ff]/30 bg-[#6ee7ff]/10 px-3.5 py-1.5">
            <MonoLabel>// get in touch</MonoLabel>
          </div>
          <h2 className="text-5xl font-black leading-[0.9] tracking-[-0.04em] text-white md:text-7xl lg:text-[80px]">
            Let's build
          </h2>
          <h2 className="mt-1 text-5xl font-black leading-[0.9] tracking-[-0.04em] md:text-7xl lg:text-[80px]">
            <GradientText>something great.</GradientText>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm text-[#a0a0b8] md:text-base">
            ¿Trabajo, colaboraciones, un café virtual, o solo decir hola? Respondo en &lt;24h.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <ContactTerminal />
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Mount `<Contact />` in App.tsx after Projects.**

- [ ] **Step 3: Files ready for commit.**

---

## Phase 9 · Footer & Assembly

### Task 26: Footer

**Files:**
- Create: `src/components/layout/Footer.tsx`

- [ ] **Step 1: Create Footer**

```tsx
// src/components/layout/Footer.tsx
import { content } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-[#6ee7ff]/20 bg-[#05050a] px-4 py-10 md:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <div className="font-mono text-sm font-bold text-white">
              <span className="text-[#6ee7ff]">&gt;</span> noel.dev
            </div>
            <p className="mt-2 max-w-xs text-xs text-[#a0a0b8]">
              Built with React, Vite, Tailwind, shadcn/ui & motion. Deployed on Vercel.
            </p>
          </div>
          <div className="flex gap-10 font-mono text-xs text-[#a0a0b8]">
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] tracking-[0.1em] text-[#6ee7ff]">NAV</span>
              <a href="#about" className="hover:text-white">about</a>
              <a href="#experience" className="hover:text-white">work</a>
              <a href="#skills" className="hover:text-white">skills</a>
              <a href="#contact" className="hover:text-white">contact</a>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] tracking-[0.1em] text-[#ff5ea8]">SOCIAL</span>
              <a href={`https://github.com/${content.contact.github}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">github ↗</a>
              <a href={`https://linkedin.com/in/${content.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">linkedin ↗</a>
              <a href={`mailto:${content.contact.email}`} className="hover:text-white">email ↗</a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4 font-mono text-[10px] text-[#60606a]">
          <span>© {new Date().getFullYear()} Noel Rincón Anaya. made in México 🇲🇽</span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#06d6a0] shadow-[0_0_8px_#06d6a0]" />
            status: available
          </span>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Update `src/App.tsx`** to include all sections:

```tsx
import { Hero } from "@/components/sections/Hero";
import { TerminalIntro } from "@/components/sections/TerminalIntro";
import { StatusCard } from "@/components/sections/StatusCard";
import { Stats } from "@/components/sections/Stats";
import { Companies } from "@/components/sections/Companies";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <TerminalIntro />
        <StatusCard />
        <Stats />
        <Companies />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <Toaster theme="dark" position="bottom-right" />
    </>
  );
}
```

- [ ] **Step 3: Run dev server and verify all 11 sections render top-to-bottom.**

```bash
npm run dev
```
Open http://localhost:5173.

- [ ] **Step 4: Files ready for commit.**

---

## Phase 10 · Polish & Deploy

### Task 27: Mobile responsiveness

**Files:**
- Modify: `src/components/sections/Hero.tsx`
- Modify: `src/components/sections/Projects.tsx` (bento collapses to 1-col on mobile via `md:` prefix — verify)
- Modify: `src/components/sections/About.tsx` (verify grid → 1 col on mobile)
- Modify: `src/components/layout/Navbar.tsx` (hide nav links on mobile)

- [ ] **Step 1: Verify Hero on mobile** — at `<640px`, many floating logos should hide or scale. Add:

```tsx
// in FloatingLogo.tsx — wrap className with responsive hiding for non-essential:
// Add to the 12 logo data entries: "hideOnMobile: true/false" and gate rendering.
```

Concrete: update `src/data/tech-logos.ts` to add `priority: 1 | 2` where priority 1 = always shown, 2 = hidden on mobile. Then in Hero, gate rendering: `techLogos.filter(l => isMobile ? l.priority === 1 : true)`.

```ts
// In src/data/tech-logos.ts, add priority field and assign:
// priority 1 (6 logos always visible): React, TypeScript, Spring Boot, Docker, MongoDB, GitHub
// priority 2 (6 logos desktop only): Next.js, Node.js, Java, Tailwind, AWS, Vercel
```

Also hide nav links on mobile by keeping `hidden md:flex`.

- [ ] **Step 2: Verify by resizing window** — no overlap at 375px width.

- [ ] **Step 3: Files ready for commit.**

---

### Task 28: Accessibility pass

**Files:**
- Modify section files to add `aria-labelledby` and h2 ids

- [ ] **Step 1: Add aria-labelledby to each section** — for each `<section id="X">`, wrap heading and add `aria-labelledby`:

```tsx
<section id="about" aria-labelledby="about-heading" ...>
  ...
  <h2 id="about-heading">...</h2>
</section>
```

Apply to: About, Experience, Skills, Projects, Contact.

- [ ] **Step 2: Add focus-visible styles** — already using `focus:ring-*` on form inputs. Ensure all `<a>`/`<button>` have visible focus. Add to `src/index.css`:

```css
a:focus-visible, button:focus-visible {
  outline: 2px solid #6ee7ff;
  outline-offset: 2px;
  border-radius: 6px;
}
```

- [ ] **Step 3: Verify Lighthouse accessibility ≥ 95**

```bash
npm run build && npm run preview
```
Then run Lighthouse in Chrome DevTools.

- [ ] **Step 4: Files ready for commit.**

---

### Task 29: Vercel deployment

**Files:** (configuration)

- [ ] **Step 1: Install Vercel CLI if not present**

```bash
npm install -g vercel
```

- [ ] **Step 2: Login**

```bash
vercel login
```

- [ ] **Step 3: Link project**

```bash
cd /Users/noel/REPOS/my-portfolio
vercel link
```

Accept defaults, choose scope.

- [ ] **Step 4: Get Resend API key** — Go to https://resend.com, create account, create API key. Copy it.

- [ ] **Step 5: Add env vars**

```bash
vercel env add RESEND_API_KEY production
# paste key when prompted
vercel env add CONTACT_TO_EMAIL production
# enter: noelrinaya318@gmail.com
```

Also add for preview and development environments.

- [ ] **Step 6: Deploy preview**

```bash
vercel
```

Verify preview URL — hero, sections, form all work. Test contact form (should send email).

- [ ] **Step 7: Deploy production**

```bash
vercel --prod
```

- [ ] **Step 8: Verify production URL — smoke test all sections, submit a form.**

---

### Task 30: Final smoke test

- [ ] **Step 1: Lighthouse report on production URL**
  - Performance ≥ 90
  - Accessibility ≥ 95
  - Best Practices ≥ 95
  - SEO ≥ 90

- [ ] **Step 2: Manual QA checklist:**
  - [ ] Hero: 12 logos float, title shines, CTAs work
  - [ ] Terminal: typewriter animation on scroll
  - [ ] Stats: counters animate in
  - [ ] About: blob morphs smoothly, bubbles parallax
  - [ ] Timeline: line draws, dots pulse on scroll
  - [ ] Skills: 4 cards render with all tags
  - [ ] Projects: 12 cards + CTA, bento spans correct, links open
  - [ ] Contact terminal: click copies, toast shows
  - [ ] Contact form: submits, email received at noelrinaya318@gmail.com
  - [ ] Footer: all links work
  - [ ] Mobile (375px width): all sections render, no overflow

- [ ] **Step 3: Fix any issues found, redeploy if needed.**

- [ ] **Step 4: Done. Portfolio is live.**

---

## Self-Review Notes

**Spec coverage:** All 11 sections covered with tasks. Design system in Task 3. Libraries in Task 1. Deploy in Task 29. A11y in Task 28.

**Placeholders:** No TBDs in code. All steps contain runnable code/commands.

**Type consistency:** `Project.size` used consistently as `"featured" | "tall" | "small"` across data + ProjectCard. `Role.color` = `"pink" | "purple" | "cyan"`. Schemas in contact-schema.ts match form validation.

**Known trade-offs:**
- Simple-icons fetched at runtime via CDN. If offline/CSP issues, switch to locally imported SVGs.
- Resend uses default `onboarding@resend.dev` sender. For production, verify a custom domain in Resend.
- No unit tests for pure UI components (verified visually). Form schema tested by Zod itself.
