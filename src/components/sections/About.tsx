import { motion, type Variants } from "motion/react";
import { PhotoBlob } from "@/components/about/PhotoBlob";
import { MiniBubble } from "@/components/about/MiniBubble";
import { MonoLabel } from "@/components/common/MonoLabel";
import { GradientText } from "@/components/common/GradientText";
import { useT } from "@/i18n/LanguageContext";

const textContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const textItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 200, damping: 22 } },
};

const metaItem: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 20 } },
};

export function About() {
  const t = useT();
  return (
    <section id="about" aria-labelledby="about-heading" className="relative overflow-hidden bg-transparent px-4 py-24 md:py-32">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 85%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <motion.div
          className="relative min-h-[480px]"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, margin: "-120px" }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        >
          <MiniBubble size={58} top="6%"  left="14%"  colorFrom="#ffcacd" colorMid="#ff5ea8" colorTo="#c2185b" variant="a" delay={0} />
          <MiniBubble size={40} top="14%" left="58%"  colorFrom="#b8f3ff" colorMid="#4dd0e1" colorTo="#0097a7" variant="b" delay={0.5} />
          <MiniBubble size={70} bottom="8%" left="8%" colorFrom="#fff3b0" colorMid="#ffd166" colorTo="#f59e0b" variant="a" delay={1} />
          <MiniBubble size={48} bottom="4%" right="18%" colorFrom="#d4b3ff" colorMid="#c471ed" colorTo="#7e22ce" variant="b" delay={0.3} />
          <MiniBubble size={56} top="46%" right="4%" colorFrom="#a8edc9" colorMid="#06d6a0" colorTo="#047857" variant="a" delay={0.8} />
          <MiniBubble size={30} top="12%" right="8%" colorFrom="#ffd4a8" colorMid="#ff9a56" colorTo="#c2410c" variant="b" />
          <MiniBubble size={24} top="38%" left="4%" colorFrom="#ffcacd" colorMid="#ff758c" colorTo="#c2185b" variant="a" delay={1.2} />
          <MiniBubble size={22} top="2%"  left="48%"  colorFrom="#c4f0ff" colorMid="#6ee7ff" colorTo="#0097a7" variant="b" />

          <div className="relative z-10 flex h-full items-center justify-center">
            <PhotoBlob />
          </div>
        </motion.div>

        <motion.div variants={textContainer} initial="hidden" whileInView="show" viewport={{ once: false, margin: "-80px" }}>
          <motion.div variants={textItem} className="mb-4 inline-flex rounded-full border border-[var(--text-accent-cyan)]/30 bg-[var(--text-accent-cyan)]/10 px-3 py-1">
            <MonoLabel>{t.about.label}</MonoLabel>
          </motion.div>
          <motion.h2 variants={textItem} id="about-heading" className="text-4xl font-black leading-none tracking-[-0.03em] text-[var(--text-primary)] md:text-[38px]">
            {t.about.titleAge}{" "}
            <GradientText>{t.about.titleHighlight}</GradientText>
          </motion.h2>
          <motion.p variants={textItem} className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
            {t.about.bio}
          </motion.p>
          <motion.div variants={textItem} className="mt-6 flex gap-4 font-mono text-[11px] text-[var(--text-muted)]">
            {t.about.meta.map((m) => (
              <motion.span key={m} variants={metaItem}>{m}</motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
