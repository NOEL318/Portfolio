import { motion, type Variants } from "motion/react";
import { content } from "@/data/content";
import { useT } from "@/i18n/LanguageContext";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 280, damping: 24 } },
};

export function Footer() {
  const t = useT();
  const year = new Date().getFullYear();
  return (
    <motion.footer
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, margin: "-40px" }}
      className="relative z-10 border-t px-4 py-10 md:py-14"
      style={{ background: "var(--footer-bg)", borderColor: "var(--border-default)" }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <motion.div variants={item}>
            <div className="font-mono text-sm font-bold text-[var(--text-primary)]">
              <span className="text-[var(--text-accent-cyan)]">&gt;</span> noel.dev
            </div>
            <p className="mt-2 max-w-xs text-xs text-[var(--text-muted)]">{t.footer.built}</p>
          </motion.div>
          <div className="flex gap-10 font-mono text-xs text-[var(--text-muted)]">
            <motion.div variants={item} className="flex flex-col gap-1.5">
              <span className="text-[10px] tracking-[0.1em] text-[var(--text-accent-cyan)]">{t.footer.navLabel}</span>
              <a href="#about" className="hover:text-[var(--text-primary)]">{t.footer.links.about}</a>
              <a href="#experience" className="hover:text-[var(--text-primary)]">{t.footer.links.work}</a>
              <a href="#skills" className="hover:text-[var(--text-primary)]">{t.footer.links.skills}</a>
              <a href="#contact" className="hover:text-[var(--text-primary)]">{t.footer.links.contact}</a>
            </motion.div>
            <motion.div variants={item} className="flex flex-col gap-1.5">
              <span className="text-[10px] tracking-[0.1em] text-[var(--text-accent-pink)]">{t.footer.socialLabel}</span>
              <a href={`https://github.com/${content.contact.github}`} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-primary)]">{t.footer.links.github}</a>
              <a href={`https://linkedin.com/in/${content.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-primary)]">{t.footer.links.linkedin}</a>
              <a href={`mailto:${content.contact.email}`} className="hover:text-[var(--text-primary)]">{t.footer.links.email}</a>
            </motion.div>
          </div>
        </div>

        <motion.div variants={item} className="mt-6 flex items-center justify-between border-t pt-4 font-mono text-[10px]" style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}>
          <span>{t.footer.copyright.replace("{year}", String(year))}</span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#06d6a0] shadow-[0_0_8px_#06d6a0]" />
            {t.footer.status}
          </span>
        </motion.div>
      </div>
    </motion.footer>
  );
}
