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
  { name: "Pokemon Game", tags: ["Java", "OOP", "Game"], accent: "#ed8d16", repo: "https://github.com/NOEL318/Pokemon-Game", size: "tall" },
  { name: "Kotlin Movies App", tags: ["Kotlin", "Firebase"], accent: "#c471ed", repo: "https://github.com/NOEL318/KotlinMoviesApp", size: "small" },
  { name: "Flower Shop Pivechas", tags: ["React", "JS"], accent: "#6ee7ff", repo: "https://github.com/NOEL318/Flower-Shop-Pivechas", demo: "https://pivechas.vercel.app", size: "small" },
  { name: "Streaming Website", tags: ["JS", "React"], accent: "#ff6b00", repo: "https://github.com/NOEL318/Streaming-Website", demo: "https://streaming-tan.vercel.app", size: "small" },
  { name: "Walmart Clone", tags: ["JS", "React"], accent: "#ffd166", repo: "https://github.com/NOEL318/Walmart", demo: "https://walmart-wine.vercel.app", size: "small" },
  { name: "Servicio Becario 2024", tags: ["JS", "Next.js"], accent: "#818cf8", repo: "https://github.com/NOEL318/Servicio-Becario-2024", demo: "https://servicio-becario-2024.vercel.app", size: "small" },
  { name: "RISC-V Processor", tags: ["Verilog", "FPGA"], accent: "#06d6a0", repo: "https://github.com/NOEL318/RISC-V", size: "small" },
  { name: "Dijkstra Algorithm", tags: ["Python", "Viz"], accent: "#5a9bd4", repo: "https://github.com/NOEL318/Dijkstra-Algorithm", demo: "https://python-dijkstra.vercel.app", size: "small" },
  { name: "PetCare App", tags: ["Swift", "SwiftUI"], accent: "#ff2d55", repo: "https://github.com/NOEL318/PetCareApp", size: "small" },
  { name: "Sistema de Ventas", tags: ["C++"], accent: "#5a9bd4", repo: "https://github.com/NOEL318/SISTEMA-DE-VENTAS", size: "small" },
  { name: "Web Compiler", tags: ["Python", "Compiler"], accent: "#10b981", repo: "https://github.com/NOEL318/Web-Compiler", demo: "https://compilador-iota.vercel.app", size: "small" },
];
