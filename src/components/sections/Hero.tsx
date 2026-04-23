import { motion } from "motion/react";
import { FloatingLogo } from "@/components/hero/FloatingLogo";
import { GradientText } from "@/components/common/GradientText";
import { StatusPill } from "@/components/common/StatusPill";
import { techLogos } from "@/data/tech-logos";
import { useT } from "@/i18n/LanguageContext";

export function Hero() {
  const t = useT();
  return (
    <section className="relative h-screen min-h-[640px] overflow-hidden bg-transparent">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at center, black 20%, transparent 80%)",
        }}
      />
      <div
        className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[40px]"
        style={{ background: "radial-gradient(circle, var(--glow) 0%, transparent 60%)" }}
      />

      {techLogos.map((logo) => (
        <div key={logo.slug} className={logo.priority === 2 ? "hidden md:contents" : "contents"}>
          <FloatingLogo logo={logo} />
        </div>
      ))}

      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <div className="max-w-3xl text-center">
          <motion.div className="mb-6" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
            <StatusPill>{t.hero.statusPill}</StatusPill>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl font-black leading-[0.95] tracking-[-0.04em] text-[var(--text-primary)] md:text-7xl"
          >
            {t.hero.greeting} <GradientText>Noel</GradientText> {t.hero.emoji}
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 text-4xl font-extrabold leading-none tracking-[-0.03em] text-[var(--text-primary)] md:text-[52px]"
          >
            <span className="italic font-medium text-[var(--text-muted)]">{t.hero.lineAItalic}</span> {t.hero.lineBBold}{" "}
            <span className="italic font-medium text-[var(--text-muted)]">{t.hero.lineCItalic}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mx-auto mt-5 max-w-lg text-sm text-[var(--text-muted)] md:text-base"
          >
            {t.hero.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 flex justify-center gap-3"
          >
            <a href="#projects" className="rounded-xl bg-gradient-to-br from-[#ff5ea8] to-[#c471ed] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(196,113,237,0.35)]">
              {t.hero.ctaPrimary}
            </a>
            <a
              href="#contact"
              className="rounded-xl border px-6 py-3 text-sm font-medium text-[var(--text-primary)] backdrop-blur transition-colors hover:opacity-80"
              style={{ borderColor: "var(--nav-chip-border)", background: "var(--nav-chip-bg)" }}
            >
              {t.hero.ctaSecondary}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
