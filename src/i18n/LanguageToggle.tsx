import { motion } from "motion/react";
import { useLang } from "./LanguageContext";

export function LanguageToggle() {
  const { lang, toggle } = useLang();
  return (
    <motion.button
      onClick={toggle}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
      className="flex h-9 items-center gap-1.5 rounded-lg border px-3 font-mono text-xs text-[var(--text-primary)] backdrop-blur transition-colors hover:opacity-80"
      style={{ borderColor: "var(--nav-chip-border)", background: "var(--nav-chip-bg)" }}
      aria-label={lang === "es" ? "Switch to English" : "Cambiar a español"}
    >
      <span className={lang === "es" ? "text-[var(--text-accent-cyan)] font-bold" : "text-[var(--text-muted)]"}>ES</span>
      <span className="text-[var(--text-muted)]">/</span>
      <span className={lang === "en" ? "text-[var(--text-accent-cyan)] font-bold" : "text-[var(--text-muted)]"}>EN</span>
    </motion.button>
  );
}
