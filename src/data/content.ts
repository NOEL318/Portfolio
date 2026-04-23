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
