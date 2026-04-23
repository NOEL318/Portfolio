import { motion, type Variants } from "motion/react";
import { useT } from "@/i18n/LanguageContext";

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, scale: 0.3, y: 30 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 220, damping: 18 } },
};

export function Stats() {
  const t = useT();
  return (
    <section className="relative bg-transparent px-4 py-14 md:py-20">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, margin: "-80px" }}
        className="mx-auto grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-4 md:gap-4"
      >
        {t.stats.map((stat) => (
          <motion.div key={stat.label} variants={item} className="text-center">
            <div className={`bg-gradient-to-br ${stat.gradient} bg-clip-text text-5xl font-black leading-none text-transparent md:text-[52px]`}>
              {stat.value}
            </div>
            <div className="mt-2 font-mono text-[10px] tracking-[0.1em] text-[var(--text-muted)]">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
