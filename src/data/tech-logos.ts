export type TechLogo = {
  slug: string;
  name: string;
  color: string;
  size: number;
  top: string;
  left?: string;
  right?: string;
  delay: number;
  rotate: number;
  anim: "floatA" | "floatB" | "floatC";
  priority: 1 | 2;
  /** If true, logo color follows the theme: white in dark, near-black in light. */
  themed?: boolean;
  /** Optional mobile-specific overrides to keep logos in corners and prevent overlap on small screens. */
  mobileSize?: number;
  mobileTop?: string;
  mobileLeft?: string;
  mobileRight?: string;
};

export const techLogos: TechLogo[] = [
  { slug: "react",        name: "React",       color: "#61dafb", size: 70, top: "14%", left: "7%",    delay: 0.0, rotate: -10, anim: "floatA", priority: 1, mobileSize: 44, mobileTop: "8%",  mobileLeft: "4%" },
  { slug: "typescript",   name: "TypeScript",  color: "#3178c6", size: 62, top: "20%", right: "8%",   delay: 0.3, rotate: 15,  anim: "floatB", priority: 1, mobileSize: 42, mobileTop: "8%",  mobileRight: "4%" },
  { slug: "nextdotjs",    name: "Next.js",     color: "#ffffff", size: 54, top: "10%", left: "28%",   delay: 1.2, rotate: 20,  anim: "floatC", priority: 2, themed: true },
  { slug: "nodedotjs",    name: "Node.js",     color: "#68a063", size: 58, top: "16%", right: "26%",  delay: 0.5, rotate: -8,  anim: "floatA", priority: 2 },
  { slug: "springboot",   name: "Spring Boot", color: "#6db33f", size: 68, top: "58%", left: "4%",    delay: 0.0, rotate: -20, anim: "floatC", priority: 1, mobileSize: 46, mobileTop: "58%", mobileLeft: "3%" },
  { slug: "openjdk",      name: "Java",        color: "#ed8d16", size: 54, top: "46%", left: "18%",   delay: 0.8, rotate: 12,  anim: "floatB", priority: 2 },
  { slug: "docker",       name: "Docker",      color: "#2496ed", size: 74, top: "78%", right: "6%",   delay: 1.0, rotate: 12,  anim: "floatA", priority: 1, mobileSize: 48, mobileTop: "82%", mobileRight: "3%" },
  { slug: "mongodb",      name: "MongoDB",     color: "#00ed64", size: 54, top: "38%", right: "22%",  delay: 0.5, rotate: -8,  anim: "floatB", priority: 1, mobileSize: 40, mobileTop: "34%", mobileRight: "3%" },
  { slug: "tailwindcss",  name: "Tailwind",    color: "#38bdf8", size: 52, top: "62%", right: "28%",  delay: 0.8, rotate: -15, anim: "floatA", priority: 2 },
  { slug: "github",       name: "GitHub",      color: "#ffffff", size: 60, top: "70%", left: "10%",   delay: 1.4, rotate: 8,   anim: "floatC", priority: 1, themed: true, mobileSize: 42, mobileTop: "82%", mobileLeft: "4%" },
  { slug: "amazonwebservices", name: "AWS",    color: "#ff9900", size: 56, top: "85%", left: "32%",   delay: 0.3, rotate: -5,  anim: "floatA", priority: 2 },
  { slug: "vercel",       name: "Vercel",      color: "#ffffff", size: 50, top: "68%", right: "18%",  delay: 0.9, rotate: -10, anim: "floatB", priority: 2, themed: true },
];
