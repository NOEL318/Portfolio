import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { useState } from "react";
import { useT } from "@/i18n/LanguageContext";
import { LanguageToggle } from "@/i18n/LanguageToggle";
import { ThemeToggle } from "@/theme/ThemeToggle";

export function Navbar() {
  const t = useT();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 30);
  });

  const links = [
    { href: "#about",      label: t.nav.about },
    { href: "#experience", label: t.nav.work },
    { href: "#skills",     label: t.nav.skills },
    { href: "#contact",    label: t.nav.contact },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-4 transition-[background,backdrop-filter,border-color] duration-300 md:px-10"
      style={{
        background: scrolled ? "color-mix(in oklab, var(--canvas) 78%, transparent)" : "transparent",
        backdropFilter: scrolled ? "blur(14px) saturate(140%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(14px) saturate(140%)" : "none",
        borderBottom: scrolled ? "1px solid var(--border-subtle)" : "1px solid transparent",
      }}
    >
      <div className="font-mono text-[13px] font-semibold text-[var(--text-primary)]">
        <span className="text-[var(--text-accent-cyan)]">&gt;</span> noel.dev
      </div>
      <div className="hidden gap-7 font-mono text-[13px] text-[var(--text-muted)] md:flex">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="transition-colors hover:text-[var(--text-primary)]">
            {link.label}
          </a>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <LanguageToggle />
        <ThemeToggle />
        <a
          href="/cv.pdf"
          className="hidden md:inline-flex rounded-lg border px-4 py-2 font-mono text-xs text-[var(--text-primary)] backdrop-blur transition-colors hover:opacity-80"
          style={{ borderColor: "var(--nav-chip-border)", background: "var(--nav-chip-bg)" }}
        >
          {t.nav.resume}
        </a>
      </div>
    </motion.nav>
  );
}
