import { motion, type Variants } from "motion/react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { skillsMeta } from "@/data/skills";
import { useT } from "@/i18n/LanguageContext";

const categoryContainer: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const card: Variants = {
  hidden: { opacity: 0, scale: 0.85, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 220, damping: 22 } },
};

const tagContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.03, delayChildren: 0.15 } },
};

const tag: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 18 } },
};

export function Skills() {
  const t = useT();
  return (
    <section id="skills" aria-labelledby="skills-heading" className="relative bg-transparent px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div id="skills-heading">
          <SectionHeader tag={t.skills.tag} title={t.skills.titleA} highlight={t.skills.titleHighlight} />
        </div>

        <motion.div
          variants={categoryContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, margin: "-80px" }}
          className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          {skillsMeta.map((cat, i) => {
            const label = t.skills.categories[i].label;
            return (
              <motion.div
                key={label}
                variants={card}
                whileHover={{ y: -6, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="rounded-2xl border p-5"
                style={{
                  background: `linear-gradient(135deg, ${cat.accent}14, var(--surface) 80%)`,
                  borderColor: `${cat.accent}55`,
                }}
              >
                <div className="font-mono text-[10px] tracking-[0.15em]" style={{ color: cat.accent }}>{label}</div>
                <motion.div variants={tagContainer} className="mt-3 flex flex-wrap gap-1.5">
                  {cat.tags.map((tg) => (
                    <motion.span
                      key={tg}
                      variants={tag}
                      className="rounded-md px-2 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                      style={{ background: `${cat.accent}22` }}
                    >
                      {tg}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center font-mono text-[11px] text-[var(--text-muted)]"
        >
          {t.skills.learningPrefix} {t.skills.learningItems.join(" · ")}
        </motion.p>
      </div>
    </section>
  );
}
