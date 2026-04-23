# Portfolio de Noel Rincón Anaya — Diseño

**Autor:** Noel Rincón Anaya
**Fecha:** 2026-04-22
**Estado:** Aprobado por el usuario, listo para plan de implementación
**Stack:** React 19 · Vite · TypeScript · Tailwind v4 · shadcn/ui
**Deploy:** Vercel

---

## 1. Contexto y objetivo

Portfolio personal para Noel, estudiante de Ingeniería en Sistemas Computacionales en UDLAP, IT Leader & Chief Software Architect en Accurate Media. Estética **cyber-tech oscura con gradientes vibrantes y formas orgánicas animadas** (combinación A+D del brainstorming). Objetivo: mostrar su stack full-stack, experiencia profesional y proyectos personales de forma memorable, con muchas animaciones y personalidad.

## 2. Sistema de diseño

### 2.1 Paleta de colores

```
Base
  --bg-primary:    #08080f   (fondo principal, casi negro azulado)
  --bg-surface:    #0a0a14   (surfaces de tarjetas tech-terminal)
  --bg-elevated:   #1a1a24   (surfaces elevados)
  --text-primary:  #ffffff
  --text-secondary:#c0c0d0
  --text-muted:    #a0a0b8

Acentos (gradientes vibrantes)
  --accent-pink:   #ff5ea8   (rosa — elemento primario)
  --accent-purple: #c471ed   (púrpura — secundario)
  --accent-cyan:   #6ee7ff   (cian — info/monospace)
  --accent-green:  #06d6a0   (verde — status/available)
  --accent-yellow: #ffd166   (amarillo — highlights)

Gradiente principal (animado):
  linear-gradient(90deg, #ff5ea8, #c471ed, #6ee7ff, #06d6a0)

Borders
  border-subtle:   rgba(255,255,255,0.06)
  border-default:  rgba(255,255,255,0.1)
  border-accent:   rgba(110,231,255,0.3)
```

### 2.2 Tipografía

- **Sans (cuerpo, títulos):** Roboto Variable (ya instalada). Weights 400/500/700/800/900.
- **Monospace (acentos, labels, terminal):** JetBrains Mono Variable (ya instalada).
- **Escala:**
  - Hero title: 68-80px, weight 900, letter-spacing -3px
  - Section title: 44-52px, weight 900, letter-spacing -2px
  - Card title: 15-22px, weight 700-800
  - Body: 13-15px, line-height 1.6-1.7
  - Label/mono: 10-11px uppercase, letter-spacing 1.5-2px

### 2.3 Espaciado y layout

- **Max-width contenido:** 1200px (lg:max-w-6xl)
- **Padding vertical de secciones:** 80-120px (py-20 md:py-30)
- **Grid gap estándar:** 12-16px
- **Border-radius:** 10-16px (cards), 999px (pills), 50% (bubbles — con morph)

### 2.4 Animaciones globales

- **Librería principal:** `motion` (Framer Motion v12+) — scroll reveals, hover, parallax, layout animations
- **Smooth scroll:** `lenis` — toda la página con ease suave
- **Utilities:** `tw-animate-css` (ya instalado) — animaciones tailwind rápidas
- **CSS keyframes** donde sea más performante (shine, float, morph, pulse, scroll)
- **Preferencia reducida:** respetar `prefers-reduced-motion` y desactivar/simplificar

## 3. Estructura de la página (11 secciones, scroll vertical)

### 3.1 Hero (01)

**Contenido:**
- Fondo: `#08080f` con grid sutil enmascarado radialmente + glow radial central
- **12 logos de tecnologías flotantes** (cards glass con logo SVG real):
  React · TypeScript · Next.js · Node.js · Spring Boot · Java · Docker · MongoDB · Tailwind · GitHub · AWS · Vercel
- Cada logo: tamaño variado (52-82px), rotación inicial, animación float individual con delays desiguales, parallax sutil al mover el mouse
- Nav top: `> noel.dev` (izq, monospace), `./about ./work ./skills ./contact` (centro), botón `resume.pdf ↗` (der)
- **Status pill:** `● available · méxico 🇲🇽` con dot cian pulsante
- **Título (H1):** "Hey, soy **Noel** 👋" — nombre en gradiente animado `shine` 4s
- **Subtítulo (H2):** "*I build* software *that works.*" — italic en gris para "I build" y "that works"
- **Descripción:** una línea corta (Ing. Sistemas · Arquitecto en Accurate Media)
- **CTAs:** botón gradiente "Ver mi trabajo →" + botón glass "Contáctame"

**Implementación:**
- SVGs de logos: paquete `simple-icons` (o SVGs inline curados) con colores reales de cada marca
- Animación float: `@keyframes floatA/B/C` con translateY + rotate, 5-9s cada uno, delays aleatorios
- Parallax mouse: hook `useMousePosition` + `motion.div` con `x/y` bindeado a la posición (amortiguado con spring)
- Shine en nombre: `background-size: 200% auto` + `@keyframes shine` 4s infinite

### 3.2 Terminal interactiva (02)

Bloque terminal bajo el hero que "tipea" info personal:

```
noel@macbook:~$ whoami
Noel Rincón Anaya — Software Architect

noel@macbook:~$ cat /now.txt
IT Leader @ Accurate Media · Building AI chatbots + microservices

noel@macbook:~$ ls ./education
→ Universidad De Las Américas Puebla (2023-2027)

noel@macbook:~$ |
```

- Fondo `#0a0a14`, borde cian 20% alpha, border-radius 14px
- Color syntax: usuario cian (`#6ee7ff`), símbolo `~` púrpura, texto blanco, flecha rosa
- **Efecto typewriter:** las líneas aparecen una a una con animación de escritura al hacer scroll (IntersectionObserver + motion)
- Cursor pulsante cian (`@keyframes blink` 1s step-end infinite)

### 3.3 Status card "now building" (03)

Tarjeta con:
- Badge verde "NOW BUILDING" + ícono ⚡
- Título: "AI chatbot con embeddings + MongoDB Vector Search"
- Subtítulo: "@ Accurate Media · 2025"
- Borde verde 20% alpha + gradient fondo sutil verde-cian
- Indicador scroll vertical a la derecha con línea cian animada bajando

### 3.4 Stats numéricos (04)

Grid de 4 columnas con contadores animados:
- **6+** años codeando
- **3** empresas
- **30+** tecnologías
- **∞** ganas de aprender

Cada número: font-size 52px, weight 900, gradiente distinto. Labels monospace minúsculas.
**Animación:** contador sube desde 0 al hacer scroll (motion `useScroll` + `useTransform`), cada uno con delay stagger.

### 3.5 Empresas / Educación (05)

Fila horizontal con los logos/texto tipográfico de:
- **Accurate Media** (rosa accent)
- **Banco Azteca** (italic Georgia)
- **UDLAP** ◆ (cyan accent)
- **Grupo Salinas** (monospace)

Label arriba: `// WHERE I'VE WORKED & STUDIED` (monospace cian 10px).

### 3.6 About + Foto blob wave (06)

**Layout:** grid 2 columnas. Izq (35% izq del viewport): foto-blob. Der (40% der): texto.

**Foto blob wave:**
- Contenedor 290×290px con `padding: 5px`
- Background: `linear-gradient(135deg, #ff5ea8, #c471ed, #6ee7ff, #06d6a0)` (sin rotación)
- Interior: `radial-gradient(circle at 35% 30%, #4a3a5a, #1a1a24)` + foto cuando disponible
- Shine highlight interno arriba-izquierda (radial-gradient con opacity 0.25, no rotating)
- **Animación `waveRoll` 13s ease-in-out infinite:** border-radius con valores 40-60% que hacen que el "bulto" rote alrededor del blob (top-right → bottom-right → bottom-left → top-left)
- **Float 9s:** `margin-top: 0 → -16px → 0`
- **La foto NO rota** — solo el contorno ondula

**8 burbujas pequeñas** flotando alrededor, cada una:
- Tamaño 20-78px, `radial-gradient` con shine
- Animación `miniRollA/B` 10-14s para ondulación + `b1-b7` 6-10s para float
- Colores variados: rosa, cian, mostaza, púrpura, verde menta, coral, naranja

**Texto derecha:**
- Badge `// ABOUT ME` cian
- Título: "21 años · **built for code.**" (gradiente en la parte bold)
- Párrafo: "Estudiante de Ing. Sistemas en UDLAP. Arquitecto de software en Accurate Media, ex-intern en Banco Azteca. Me obsesiona construir software que funcione..."
- Metadata: `📍 México  🎂 21  🎓 UDLAP'27`

### 3.7 Experience · Timeline vertical (07)

Timeline con línea vertical y glow dots.

**Estructura:**
- Izquierda: línea vertical 2px con `linear-gradient(180deg, #ff5ea8, #c471ed, #6ee7ff, #06d6a0)`
- 3 dots (16px circles) con `box-shadow: 0 0 15px <color>` para glow
- Derecha: contenido de cada rol

**Roles (del CV):**

1. **2025 — now** · Accurate Media · **IT Leader & Chief Software Architect**
   AI chatbots con MongoDB Vector Search · Microservicios Spring Boot + Python · Docker Swarm + CI/CD · Frontend React/Tailwind/shadcn · Automatización Apollo.io
   Color: `#ff5ea8` (rosa)

2. **2025** · Banco Azteca · **Backend & Architecture Intern**
   Spring Boot + Clean Architecture · Kotlin con Koin · AWS (EC2, ECR, S3, IAM) · JUnit
   Color: `#c471ed` (púrpura)

3. **2023** · Banco Azteca · **Internship Web Developer**
   Next.js + TypeScript · Sanity CMS · Cloudinary · Full-stack web apps
   Color: `#6ee7ff` (cian)

(Nota: el CV también menciona "High School Web Developer 10/2025-Today" — lo omitimos en este timeline para no duplicar con Accurate Media, o lo fusionamos si el usuario lo pide)

**Animaciones:**
- Al scroll: la línea se "dibuja" de arriba a abajo (stroke-dasharray animado o máscara lineal)
- Cada dot pulsa al llegar al viewport (scale 1 → 1.3 → 1 + glow intensifica)
- Cada card de contenido aparece con fade-in + translateY stagger

### 3.8 Skills detallado (08)

**Header:** `// SKILLS` + "Full-stack, **full-throttle.**"

**Grid 4 columnas** con una tarjeta por categoría:

| Categoría | Tags (tech stack) | Color acento |
|-----------|-------------------|--------------|
| **FRONTEND** | React · Next.js · TypeScript · Redux · Tailwind · shadcn/ui · HTML5 · CSS3 | `#61dafb` cian React |
| **BACKEND** | Spring Boot · Java · Node.js · Express · Python · C++ · Kotlin · SwiftUI | `#6db33f` verde Spring |
| **DEVOPS & CLOUD** | Docker · AWS · Vercel · Linux · GitHub Actions · Git · Docker Swarm | `#2496ed` azul Docker |
| **DATA & TOOLS** | MongoDB · SQL · Firebase · Cloudinary · Jest · JUnit · Postman · Swagger | `#00ed64` verde Mongo |

Cada tag: `padding: 3px 9px`, background 10% del color, border-radius 6px, font mono 10px.

**Footer de sección:** `// learning: SOLID · design patterns · CI/CD · AI-models training`

**Animación:** cards con tilt 3D al hover (motion + rotateY/rotateX); tags aparecen con stagger.

### 3.9 Projects · Bento grid (09)

**Header:** `// SELECTED WORK` + "Projects **I'm proud of.**"

**Layout:** grid 4 columnas con spans variados:

| Proyecto | Span | Descripción | Tags | Color |
|----------|------|-------------|------|-------|
| ★ **Accesos UDLAP** (FEATURED) | 2×2 | Sistema de control de accesos UDLAP, full-stack TS, 28 issues activas, deploy live | TypeScript · React · Vercel | rosa |
| **Pokemon Game** | 1×2 | Juego Pokemon completo en Java con OOP, combate, progresión. 48MB | Java · OOP · Game | naranja |
| **Kotlin Movies App** | 1×1 | APIs externas, Firebase, Room DB, imágenes optimizadas | Kotlin · Firebase | púrpura |
| **Flower Shop Pivechas** | 1×1 | E-commerce React, 21MB, live en pivechas.vercel.app | React · JS | cian |
| **Streaming Website** | 1×1 | Plataforma streaming, 11MB, live | JS · React | naranja-rojo |
| **Walmart Clone** | 1×1 | Clon e-commerce Walmart, 10MB, live | JS · React | amarillo |
| **Servicio Becario 2024** | 1×1 | Plataforma universitaria, 22MB, live | JS · Next.js | índigo |
| **RISC-V Processor** | 1×1 | Procesador en Verilog para FPGA DE10-Lite | Verilog · FPGA | verde |
| **Dijkstra Algorithm** | 1×1 | Visualizador algoritmo en Python web, live | Python · Viz | azul |
| **PetCare App** | 1×1 | iOS app para cuidadores de perros | Swift · SwiftUI | rojo |
| **Sistema de Ventas** | 1×1 | Gestión de ventas C++ · 1⭐ | C++ | azul oscuro |
| **Web Compiler** | 1×1 | Compilador en Python web, live | Python · Compiler | verde esmeralda |

**Cada card:**
- Background: `linear-gradient(135deg, rgba(<color>,0.12), rgba(10,10,15,0.5))`
- Border: `1px solid rgba(<color>,0.35)`
- Corner label en mono con el tipo + badge "· LIVE" si tiene homepage
- Título + descripción corta
- Tags mono al fondo
- Ícono "↗" arriba-derecha clickeable (abre demo o repo)

**Featured (Accesos UDLAP):**
- Glow rosa en esquina sup-der (radial + blur)
- Título 32px weight 900
- Descripción más larga
- 3 tags + "+3"
- Footer con URL visible

**CTA al final:** banner full-width `// there's more on GitHub — 20+ repos públicos — [github.com/NOEL318 ↗]`

**Animación:**
- Entry: stagger fade-in de arriba a abajo al scroll
- Hover: tilt 3D + escala 1.02 + glow intensifies
- El featured tiene glow animado breathing

### 3.10 Contact (10)

**Header grande centrado:**
- Badge `// GET IN TOUCH`
- Título 80px: "Let's build / something great."
- Segunda línea con gradiente animado shine
- Subtítulo: "¿Trabajo, colaboraciones, un café virtual, o solo decir hola? Respondo en <24h."

**Layout 2 columnas** (max-width 900px):

**Izquierda · Terminal JSON:**
```
○ ○ ○                         contact.json
~ $ cat contact.json
{
  "email":    "noelrinaya318@gmail.com",
  "github":   "noel318",
  "linkedin": "noel-rincon",
  "phone":    "+52 55 1234 8710",
  "location": "México",
  "status":   "available" ●
}
~ $ _
// click en cualquier valor para copiar
```
- Fondo `#0a0a14`, border cian 20% alpha
- Macos dots ○○○ en header
- Syntax highlighting: keys rosa, values amarillos, status verde con dot
- Valores de email/github/linkedin **clickeables**: copian al portapapeles con toast feedback
- Dot verde pulsante en "available"
- Cursor pulsante

**Derecha · Formulario:**
- Background glass con gradient sutil rosa-cian
- Label `// OR SEND A MESSAGE` rosa
- Campos: NAME, EMAIL, MESSAGE (textarea)
- Cada input: fondo negro alpha 35%, border blanco 10%, rounded 10px
- Botón gradient rosa-púrpura full-width: "Send message →"

**Backend del formulario:** **Resend** (confirmado por usuario)
- Vercel Edge Function `/api/contact`
- Package `resend` instalado
- API key en `RESEND_API_KEY` env var (Vercel env)
- Email destino: `noelrinaya318@gmail.com`
- Validación server-side: name required, email format, message 10-1000 chars
- Rate limiting básico: 5 requests/15min por IP
- Response: success/error JSON → UI muestra toast

### 3.11 Footer (11)

- Background `#05050a`, border top cian 20%
- Izquierda: `> noel.dev` + "Built with React, Vite, Tailwind, shadcn/ui & motion. Deployed on Vercel."
- Centro/derecha: 2 columnas
  - NAV: about · work · skills · contact
  - SOCIAL: github ↗ · linkedin ↗ · email ↗
- Línea divisoria sutil
- Bottom: `© 2026 Noel Rincón Anaya. made in México 🇲🇽` + status dot verde "available"

## 4. Arquitectura de componentes

```
src/
├── App.tsx                           # layout principal, Lenis provider, mount de secciones
├── main.tsx
├── index.css                         # tailwind base + custom css vars + keyframes globales
├── components/
│   ├── ui/                           # shadcn components (Button, Card, Input, Textarea, Toast)
│   ├── layout/
│   │   ├── Navbar.tsx                # nav fija del hero
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx                  # hero con logos flotantes
│   │   ├── TerminalIntro.tsx         # terminal typewriter (section 02)
│   │   ├── StatusCard.tsx            # "now building" (03)
│   │   ├── Stats.tsx                 # counters (04)
│   │   ├── Companies.tsx             # empresas (05)
│   │   ├── About.tsx                 # blob wave + texto (06)
│   │   ├── Experience.tsx            # timeline (07)
│   │   ├── Skills.tsx                # 4 categorías (08)
│   │   ├── Projects.tsx              # bento grid (09)
│   │   └── Contact.tsx               # form + terminal JSON (10)
│   ├── hero/
│   │   ├── FloatingLogo.tsx          # 1 logo flotante con animación
│   │   └── tech-logos.ts             # data de los 12 logos con colores + svg
│   ├── about/
│   │   ├── PhotoBlob.tsx             # blob wave principal con foto
│   │   └── MiniBubble.tsx            # burbuja pequeña
│   ├── projects/
│   │   ├── ProjectCard.tsx           # card genérica (acepta size prop: "featured"|"tall"|"small")
│   │   └── projects-data.ts          # array de 12 proyectos
│   ├── skills/
│   │   └── SkillCategory.tsx         # card de categoría con tags
│   ├── contact/
│   │   ├── ContactTerminal.tsx       # terminal JSON con copy
│   │   └── ContactForm.tsx           # form con Resend
│   └── common/
│       ├── GradientText.tsx          # texto con gradiente animado shine
│       ├── StatusPill.tsx            # pill con dot pulsante
│       └── MonoLabel.tsx             # label monospace (// ABOUT ME etc)
├── hooks/
│   ├── useMousePosition.ts           # para parallax
│   ├── useInView.ts                  # para reveals (o usar motion)
│   └── useClipboard.ts               # para copy-to-clipboard con toast
├── lib/
│   ├── utils.ts                      # cn() de shadcn, ya existe
│   └── lenis.ts                      # singleton Lenis
├── data/
│   ├── experience.ts                 # 3 roles del CV
│   ├── skills.ts                     # 4 categorías con tags
│   ├── projects.ts                   # 12 proyectos
│   └── contact.ts                    # email, github, linkedin, phone
└── api/
    └── contact.ts                    # Vercel Edge Function (o /api/contact.ts en root)
```

## 5. Librerías a instalar

**Nuevas dependencias:**
```json
{
  "motion": "^12.x",              // animaciones (antes framer-motion)
  "lenis": "^1.x",                // smooth scroll
  "resend": "^4.x",               // contact form (email)
  "sonner": "^1.x",               // toasts (shadcn recomienda sonner)
  "simple-icons": "^13.x",        // SVGs de marcas tech (solo si no usamos lucide)
  "zod": "^3.x"                   // validación del form server-side
}
```

**Ya instaladas:**
- react 19, react-dom 19
- tailwindcss 4 + @tailwindcss/vite
- shadcn/ui + radix-ui
- lucide-react
- tw-animate-css
- @fontsource-variable/jetbrains-mono, roboto

**shadcn components a agregar:**
```bash
npx shadcn@latest add button input textarea toast badge card sonner
```

## 6. Deployment (Vercel)

1. `vercel login` + `vercel link` en el root del proyecto
2. **Variables de entorno en Vercel:**
   - `RESEND_API_KEY` (obtener en resend.com, plan gratis 3000/mes)
   - `CONTACT_TO_EMAIL=noelrinaya318@gmail.com`
3. Config automática: Vercel detecta Vite → `npm run build` → `dist/`
4. Edge Function: ruta `/api/contact.ts` con runtime `edge`
5. Custom domain: opcional (ej: noel.dev / noelrincon.dev)
6. **Optimizaciones:**
   - Imágenes: Vercel `<Image>` no aplica (Vite). Usar `<img loading="lazy">` + formatos webp/avif
   - `vite.config.ts` con chunk splitting para motion
   - `prefers-reduced-motion` respetado

## 7. Accesibilidad y performance

- **Contraste:** textos base sobre `#08080f` con blanco y gris (`#c0c0d0`) cumplen AA
- **Focus visible:** anillo cian en todos los interactivos (`focus-visible:ring-2 ring-cyan-400`)
- **`prefers-reduced-motion`:** desactivar floats, morphs, shine. Mantener solo opacity transitions
- **Semántica:** `<section>` con `aria-labelledby` por cada bloque, `<main>`, `<nav>`, `<footer>`
- **Keyboard nav:** tab reachable en todos los CTAs, links y form
- **Lighthouse target:** 90+ en performance, 100 en accesibilidad/best-practices/SEO
- **Lazy load:** secciones después del hero con `React.lazy` + `Suspense`

## 8. Foto del usuario

Cuando Noel tenga la foto final:
- Colocar en `/public/me.jpg` (o `.webp` recomendado)
- Tamaño recomendado: cuadrada, 800×800px mínimo
- El componente `PhotoBlob` la importa como `<img src="/me.jpg" alt="Noel Rincón" />`
- Mientras tanto, placeholder con gradient + inicial "N"

## 9. Branding / textos personalizables

Strings centralizados en `/src/data/content.ts` para fácil edición:
```ts
export const content = {
  hero: {
    name: "Noel",
    tagline: "I build software that works.",
    location: "Ciudad de México, Méx.",
    status: "available",
  },
  about: {
    age: 21,
    university: "UDLAP",
    bio: "Estudiante de Ingeniería en Sistemas Computacionales...",
  },
  // ...
}
```

## 10. Criterios de éxito

- [ ] Deploy funcional en Vercel con dominio default
- [ ] Lighthouse ≥ 90 performance, 100 a11y
- [ ] Formulario de contacto envía email vía Resend sin errores
- [ ] Todas las animaciones fluidas a 60fps (blob morph, floats, timeline draw)
- [ ] Funciona en móvil (nav hamburger, grids 1-col, bento colapsa)
- [ ] `prefers-reduced-motion` respetado
- [ ] 12 proyectos con links funcionales (demo + repo)
- [ ] Formulario valida cliente + servidor
- [ ] Toasts de feedback (copy success, form success/error)

## 11. Fuera de alcance

- Blog / CMS (no requerido)
- Multi-idioma (solo español + inglés en algunos textos estilísticos)
- Analytics (opcional, agregar Vercel Analytics después)
- Dark/light mode toggle (el diseño es dark-only por diseño)
- Internacionalización del form (solo español)

---

**Siguiente paso:** este spec se transforma en un plan de implementación detallado (con la skill `writing-plans`), dividido en milestones ejecutables (setup inicial, sistema de diseño, secciones 1-11, form backend, deploy).
