export type Dict = {
  nav: { about: string; work: string; skills: string; contact: string; resume: string };
  langToggleLabel: string;
  hero: {
    statusPill: string;
    greeting: string;
    emoji: string;
    lineAItalic: string;
    lineBBold: string;
    lineCItalic: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  terminal: {
    lines: { cmd: string; out: string }[];
    file: string;
  };
  status: { label: string; title: string; subtitle: string };
  stats: { value: string; label: string; gradient: string }[];
  companies: { label: string };
  about: {
    label: string;
    titleAge: string;
    titleHighlight: string;
    bio: string;
    meta: string[];
  };
  experience: {
    tag: string;
    titleA: string;
    titleHighlight: string;
    roles: { title: string; points: string[] }[];
  };
  skills: {
    tag: string;
    titleA: string;
    titleHighlight: string;
    categories: { label: string }[];
    learningPrefix: string;
    learningItems: string[];
  };
  projects: {
    tag: string;
    titleA: string;
    titleHighlight: string;
    items: { labelPrefix: string; description: string }[];
    ctaHint: string;
    ctaText: string;
  };
  contact: {
    tag: string;
    titleA: string;
    titleHighlight: string;
    subtitle: string;
    terminalHint: string;
    terminalFileLabel: string;
    form: {
      heading: string;
      name: string;
      email: string;
      message: string;
      namePh: string;
      emailPh: string;
      messagePh: string;
      submit: string;
      submitting: string;
      successToast: string;
      errorGeneric: string;
    };
    validation: { nameShort: string; emailInvalid: string; messageShort: string };
    copyLabels: { email: string; github: string; linkedin: string; phone: string; copied: string; error: string };
  };
  footer: {
    built: string;
    navLabel: string;
    socialLabel: string;
    links: { about: string; work: string; skills: string; contact: string; github: string; linkedin: string; email: string };
    copyright: string;
    status: string;
  };
};

export const es: Dict = {
  nav: { about: "./sobre-mi", work: "./trabajo", skills: "./skills", contact: "./contacto", resume: "cv.pdf ↗" },
  langToggleLabel: "EN",
  hero: {
    statusPill: "disponible · México 🇲🇽",
    greeting: "Hey, soy",
    emoji: "👋",
    lineAItalic: "I build",
    lineBBold: "software",
    lineCItalic: "that works.",
    description: "Ingeniero en Sistemas Computacionales · Arquitecto de software en Accurate Media.",
    ctaPrimary: "Ver mi trabajo →",
    ctaSecondary: "Contáctame",
  },
  terminal: {
    lines: [
      { cmd: "whoami", out: "Noel Rincón Anaya — Software Architect" },
      { cmd: "cat /now.txt", out: "IT Leader @ Accurate Media · Construyendo chatbots con IA + microservicios" },
      { cmd: "ls ./educacion", out: "→ Universidad De Las Américas Puebla (2023-2027)" },
    ],
    file: "~/noel",
  },
  status: {
    label: "CONSTRUYENDO AHORA",
    title: "AI agent con embeddings + MongoDB Vector Search",
    subtitle: "@ Accurate Media · 2025",
  },
  stats: [
    { value: "6+", label: "AÑOS CODEANDO", gradient: "from-pink-400 to-purple-500" },
    { value: "3", label: "EMPRESAS", gradient: "from-cyan-300 to-purple-500" },
    { value: "30+", label: "TECNOLOGÍAS", gradient: "from-yellow-300 to-pink-500" },
    { value: "∞", label: "GANAS DE APRENDER", gradient: "from-green-400 to-cyan-300" },
  ],
  companies: { label: "// donde he trabajado y estudiado" },
  about: {
    label: "// sobre mí",
    titleAge: "21 años ·",
    titleHighlight: "built for code.",
    bio: "Estudiante de Ingeniería en Sistemas Computacionales en UDLAP. Arquitecto de software en Accurate Media, ex-intern en Banco Azteca. Me obsesiona construir software que funcione — backend, frontend, infraestructura, lo que haga falta.",
    meta: ["📍 México", "🎂 21", "🎓 UDLAP'27"],
  },
  experience: {
    tag: "// experiencia",
    titleA: "Donde",
    titleHighlight: "he construido.",
    roles: [
      {
        title: "IT Leader & Chief Software Architect",
        points: [
          "Agentes de IA usando MongoDB Vector Search y embeddings.",
          "Microservicios descentralizados (Spring Boot + Python).",
          "Docker Swarm · Docker Compose · CI/CD con GitHub Actions.",
          "Frontend React + Tailwind + shadcn/ui.",
        ],
      },
      {
        title: "Backend & Architecture Intern",
        points: [
          "Spring Boot + Clean Architecture + SOLID + patrones de diseño.",
          "Microservicios y REST APIs internas/externas.",
          "Kotlin con Koin para DI.",
          "AWS: EC2, ECR, S3, IAM.",
          "Pruebas con JUnit.",
        ],
      },
      {
        title: "Internship Web Developer",
        points: [
          "Apps web full-stack con Next.js + TypeScript.",
          "CMS propio con Sanity.",
          "Cloudinary para optimización de imágenes.",
        ],
      },
    ],
  },
  skills: {
    tag: "// skills",
    titleA: "Full-stack,",
    titleHighlight: "full-throttle.",
    categories: [
      { label: "FRONTEND" },
      { label: "BACKEND" },
      { label: "DEVOPS & CLOUD" },
      { label: "DATA & TOOLS" },
    ],
    learningPrefix: "// aprendiendo:",
    learningItems: ["SOLID", "patrones de diseño", "CI/CD", "entrenamiento de modelos IA"],
  },
  projects: {
    tag: "// proyectos destacados",
    titleA: "Proyectos",
    titleHighlight: "de los que me siento orgulloso.",
    items: [
      { labelPrefix: "FEATURED · LIVE", description: "Sistema completo de control de accesos para UDLAP. Full-stack TypeScript, en desarrollo activo con 28 issues abiertas y deploy en producción." },
      { labelPrefix: "IA · VLM LOCAL", description: "Clasificador de riesgo en aeropuertos con VLM local (LLaVA-Phi3 vía Ollama) y fine-tuning LoRA en 4-bit sobre CPU." },
      { labelPrefix: "JUEGO JAVA · 48MB", description: "Juego Pokemon completo en Java con OOP, mecánicas de combate, inventario y progresión." },
      { labelPrefix: "FINTECH · LIVE", description: "Plataforma de análisis bursátil y paper trading para BMV/GBM México. Next.js 16, Drizzle + Neon, Lightweight Charts." },
      { labelPrefix: "AGENTE · PROLOG", description: "Recomendador híbrido de películas (MovieMood) en Python + Prolog, FastAPI con embeddings y FAISS." },
      { labelPrefix: "APP ANDROID", description: "App Android con APIs externas, Firebase y Room DB, imágenes optimizadas." },
      { labelPrefix: "E-COMMERCE · LIVE", description: "E-commerce React con 21MB de código. Deploy en Vercel." },
      { labelPrefix: "CLON · LIVE", description: "Clon del e-commerce de Walmart. 10MB, deploy en Vercel." },
      { labelPrefix: "UNIVERSIDAD · LIVE", description: "Plataforma universitaria · 22MB, deploy activo." },
      { labelPrefix: "HARDWARE · VERILOG", description: "Procesador RISC-V diseñado en Verilog para FPGA DE10-Lite." },
      { labelPrefix: "ALGORITMO · LIVE", description: "Visualizador del algoritmo Dijkstra en Python web." },
      { labelPrefix: "iOS · SWIFT", description: "App iOS para cuidadores de perros y su comunidad." },
      { labelPrefix: "COMPILADOR · LIVE", description: "Compilador web en Python, deploy en Vercel." },
    ],
    ctaHint: "// hay más en GitHub",
    ctaText: "20+ repos públicos · Android, iOS, web, hardware, algoritmos",
  },
  contact: {
    tag: "// contáctame",
    titleA: "Construyamos",
    titleHighlight: "algo genial.",
    subtitle: "¿Trabajo, colaboraciones, un café virtual, o solo decir hola? Respondo en <24h.",
    terminalHint: "// click en cualquier valor para copiar",
    terminalFileLabel: "contact.json",
    form: {
      heading: "// o envía un mensaje",
      name: "NOMBRE",
      email: "EMAIL",
      message: "MENSAJE",
      namePh: "Tu nombre...",
      emailPh: "tu@email.com",
      messagePh: "Cuéntame...",
      submit: "Enviar mensaje →",
      submitting: "Enviando...",
      successToast: "¡Mensaje enviado! Respondo en <24h.",
      errorGeneric: "Error enviando",
    },
    validation: { nameShort: "Nombre muy corto", emailInvalid: "Email inválido", messageShort: "Mensaje muy corto" },
    copyLabels: { email: "Email", github: "GitHub", linkedin: "LinkedIn", phone: "Teléfono", copied: "Copiado", error: "No se pudo copiar" },
  },
  footer: {
    built: "Hecho con React, Vite, Tailwind, shadcn/ui y motion. Deploy en Vercel.",
    navLabel: "NAV",
    socialLabel: "SOCIAL",
    links: { about: "sobre mí", work: "trabajo", skills: "skills", contact: "contacto", github: "github ↗", linkedin: "linkedin ↗", email: "email ↗" },
    copyright: "© {year} Noel Rincón Anaya. hecho en México 🇲🇽",
    status: "status: disponible",
  },
};

export const en: Dict = {
  nav: { about: "./about", work: "./work", skills: "./skills", contact: "./contact", resume: "resume.pdf ↗" },
  langToggleLabel: "ES",
  hero: {
    statusPill: "available · México 🇲🇽",
    greeting: "Hey, I'm",
    emoji: "👋",
    lineAItalic: "I build",
    lineBBold: "software",
    lineCItalic: "that works.",
    description: "Computational Systems Engineer · Software Architect at Accurate Media.",
    ctaPrimary: "See my work →",
    ctaSecondary: "Get in touch",
  },
  terminal: {
    lines: [
      { cmd: "whoami", out: "Noel Rincón Anaya — Software Architect" },
      { cmd: "cat /now.txt", out: "IT Leader @ Accurate Media · Building AI chatbots + microservices" },
      { cmd: "ls ./education", out: "→ Universidad De Las Américas Puebla (2023-2027)" },
    ],
    file: "~/noel",
  },
  status: {
    label: "NOW BUILDING",
    title: "AI agents with embeddings + MongoDB Vector Search",
    subtitle: "@ Accurate Media · 2025",
  },
  stats: [
    { value: "6+", label: "YEARS CODING", gradient: "from-pink-400 to-purple-500" },
    { value: "3", label: "COMPANIES", gradient: "from-cyan-300 to-purple-500" },
    { value: "30+", label: "TECHNOLOGIES", gradient: "from-yellow-300 to-pink-500" },
    { value: "∞", label: "EAGERNESS TO LEARN", gradient: "from-green-400 to-cyan-300" },
  ],
  companies: { label: "// where I've worked & studied" },
  about: {
    label: "// about me",
    titleAge: "21 years ·",
    titleHighlight: "built for code.",
    bio: "Computational Systems Engineering student at UDLAP. Software Architect at Accurate Media, ex-intern at Banco Azteca. I'm obsessed with building software that works — backend, frontend, infrastructure, whatever it takes.",
    meta: ["📍 México", "🎂 21", "🎓 UDLAP'27"],
  },
  experience: {
    tag: "// experience",
    titleA: "Where I've",
    titleHighlight: "built stuff.",
    roles: [
      {
        title: "IT Leader & Chief Software Architect",
        points: [
          "AI agents with MongoDB Vector Search and embeddings.",
          "Decentralized microservices (Spring Boot + Python).",
          "Docker Swarm · Docker Compose · VPS · CI/CD with GitHub Actions.",
          "React + Tailwind + shadcn/ui frontends."
        ],
      },
      {
        title: "Backend & Architecture Intern",
        points: [
          "Spring Boot + Clean Architecture + SOLID + design patterns.",
          "Internal and external microservices and REST APIs.",
          "Kotlin with Koin for DI.",
          "AWS: EC2, ECR, S3, IAM.",
          "JUnit testing.",
        ],
      },
      {
        title: "Internship Web Developer",
        points: [
          "Full-stack web apps with Next.js + TypeScript.",
          "Custom CMS with Sanity.",
          "Cloudinary for image optimization.",
        ],
      },
    ],
  },
  skills: {
    tag: "// skills",
    titleA: "Full-stack,",
    titleHighlight: "full-throttle.",
    categories: [
      { label: "FRONTEND" },
      { label: "BACKEND" },
      { label: "DEVOPS & CLOUD" },
      { label: "DATA & TOOLS" },
    ],
    learningPrefix: "// learning:",
    learningItems: ["SOLID", "design patterns", "CI/CD", "AI-model training"],
  },
  projects: {
    tag: "// selected work",
    titleA: "Projects",
    titleHighlight: "I'm proud of.",
    items: [
      { labelPrefix: "FEATURED · LIVE", description: "Full access-control system for UDLAP. Full-stack TypeScript, actively developed with 28 open issues and a production deploy." },
      { labelPrefix: "AI · LOCAL VLM", description: "Airport risk classifier powered by a local VLM (LLaVA-Phi3 via Ollama) with 4-bit LoRA fine-tuning on CPU." },
      { labelPrefix: "JAVA GAME · 48MB", description: "Complete Pokemon game in Java with OOP, combat mechanics, inventory, and progression." },
      { labelPrefix: "FINTECH · LIVE", description: "Stock analysis and paper-trading platform for the Mexican market (BMV/GBM). Next.js 16, Drizzle + Neon, Lightweight Charts." },
      { labelPrefix: "AGENT · PROLOG", description: "Hybrid movie recommender (MovieMood) built with Python + Prolog, FastAPI with embeddings and FAISS." },
      { labelPrefix: "ANDROID APP", description: "Android app consuming external APIs with Firebase, Room DB, and optimized image handling." },
      { labelPrefix: "E-COMMERCE · LIVE", description: "React e-commerce site, 21MB of code. Deployed on Vercel." },
      { labelPrefix: "CLONE · LIVE", description: "Walmart e-commerce clone. 10MB, deployed on Vercel." },
      { labelPrefix: "UNIVERSITY · LIVE", description: "University scholarship platform · 22MB, active deploy." },
      { labelPrefix: "HARDWARE · VERILOG", description: "RISC-V processor designed in Verilog for FPGA DE10-Lite." },
      { labelPrefix: "ALGO · LIVE", description: "Dijkstra algorithm visualizer in Python web." },
      { labelPrefix: "iOS · SWIFT", description: "iOS app for dog caretakers and their community." },
      { labelPrefix: "COMPILER · LIVE", description: "Web-based Python compiler, deployed on Vercel." },
    ],
    ctaHint: "// there's more on GitHub",
    ctaText: "20+ public repos · Android, iOS, web, hardware, algorithms",
  },
  contact: {
    tag: "// get in touch",
    titleA: "Let's build",
    titleHighlight: "something great.",
    subtitle: "Work, collaborations, a virtual coffee, or just saying hi? I reply in <24h.",
    terminalHint: "// click any value to copy",
    terminalFileLabel: "contact.json",
    form: {
      heading: "// or send a message",
      name: "NAME",
      email: "EMAIL",
      message: "MESSAGE",
      namePh: "Your name...",
      emailPh: "your@email.com",
      messagePh: "Tell me...",
      submit: "Send message →",
      submitting: "Sending...",
      successToast: "Message sent! I'll reply in <24h.",
      errorGeneric: "Error sending",
    },
    validation: { nameShort: "Name too short", emailInvalid: "Invalid email", messageShort: "Message too short" },
    copyLabels: { email: "Email", github: "GitHub", linkedin: "LinkedIn", phone: "Phone", copied: "Copied", error: "Could not copy" },
  },
  footer: {
    built: "Built with React, Vite, Tailwind, shadcn/ui & motion. Deployed on Vercel.",
    navLabel: "NAV",
    socialLabel: "SOCIAL",
    links: { about: "about", work: "work", skills: "skills", contact: "contact", github: "github ↗", linkedin: "linkedin ↗", email: "email ↗" },
    copyright: "© {year} Noel Rincón Anaya. made in México 🇲🇽",
    status: "status: available",
  },
};

export const dictionaries = { es, en } as const;
export type Lang = keyof typeof dictionaries;
