export type ProjectSize = "featured" | "tall" | "small";

export type ProjectMeta = {
  name: string;
  tags: string[];
  accent: string;
  repo: string;
  demo?: string;
  size: ProjectSize;
  featured?: boolean;
};

export const projectsMeta: ProjectMeta[] = [
  { name: "Accesos UDLAP", tags: ["TypeScript", "React", "Vercel"], accent: "#ff5ea8", repo: "https://github.com/NOEL318/Accesos-UDLAP", demo: "https://accesos-udlap.vercel.app", size: "featured", featured: true },
  { name: "AI Airport Security", tags: ["Python", "VLM", "LoRA"], accent: "#a78bfa", repo: "https://github.com/NOEL318/AI-Airport-Security", size: "tall" },
  { name: "Pokemon Game", tags: ["Java", "OOP", "Game"], accent: "#ed8d16", repo: "https://github.com/NOEL318/Pokemon-Game", size: "tall" },
  { name: "BMV Stock", tags: ["Next.js", "TypeScript", "Finance"], accent: "#fbbf24", repo: "https://github.com/NOEL318/BMV-Stock", demo: "https://bmv-stock.vercel.app", size: "small" },
  { name: "MovieMood (Prolog)", tags: ["Prolog", "FastAPI", "React"], accent: "#22d3ee", repo: "https://github.com/NOEL318/findings-with-prolog", size: "small" },
  { name: "Kotlin Movies App", tags: ["Kotlin", "Firebase"], accent: "#c471ed", repo: "https://github.com/NOEL318/KotlinMoviesApp", size: "small" },
  { name: "Flower Shop Pivechas", tags: ["React", "JS"], accent: "#6ee7ff", repo: "https://github.com/NOEL318/Flower-Shop-Pivechas", demo: "https://pivechas.vercel.app", size: "small" },
  { name: "Walmart Clone", tags: ["JS", "React"], accent: "#ffd166", repo: "https://github.com/NOEL318/Walmart", demo: "https://walmart-wine.vercel.app", size: "small" },
  { name: "Servicio Becario 2024", tags: ["JS", "Next.js"], accent: "#818cf8", repo: "https://github.com/NOEL318/Servicio-Becario-2024", demo: "https://servicio-becario-2024.vercel.app", size: "small" },
  { name: "RISC-V Processor", tags: ["Verilog", "FPGA"], accent: "#06d6a0", repo: "https://github.com/NOEL318/RISC-V", size: "small" },
  { name: "Dijkstra Algorithm", tags: ["Python", "Viz"], accent: "#5a9bd4", repo: "https://github.com/NOEL318/Dijkstra-Algorithm", demo: "https://python-dijkstra.vercel.app", size: "small" },
  { name: "PetCare App", tags: ["Swift", "SwiftUI"], accent: "#ff2d55", repo: "https://github.com/NOEL318/PetCareApp", size: "small" },
  { name: "Web Compiler", tags: ["Python", "Compiler"], accent: "#10b981", repo: "https://github.com/NOEL318/Web-Compiler", demo: "https://compilador-iota.vercel.app", size: "small" },
];
