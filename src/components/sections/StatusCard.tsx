import { motion } from "motion/react";
import { useT } from "@/i18n/LanguageContext";

export function StatusCard() {
  const t = useT();
  return (
    <section className="relative bg-transparent px-4 py-8 md:py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto flex max-w-3xl items-center gap-4 rounded-2xl border border-[var(--color-accent-green)]/25 bg-gradient-to-br from-[var(--color-accent-green)]/10 to-[var(--color-accent-cyan)]/5 p-5 md:p-6"
      >
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-accent-green)] to-[var(--color-accent-cyan)] text-xl">⚡</div>
        <div className="flex-1">
          <div className="font-mono text-[10px] tracking-[0.15em] text-[var(--text-accent-green)]">{t.status.label}</div>
          <div className="mt-1 text-sm font-semibold text-[var(--text-primary)] md:text-base">{t.status.title}</div>
          <div className="mt-0.5 text-xs text-[var(--text-muted)]">{t.status.subtitle}</div>
        </div>
      </motion.div>
    </section>
  );
}
