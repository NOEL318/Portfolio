import { motion, type Variants } from "motion/react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { experienceMeta, type RoleMeta } from "@/data/experience";
import { useT } from "@/i18n/LanguageContext";

const colorMap: Record<RoleMeta["color"], string> = {
  pink: "#ff5ea8",
  purple: "#c471ed",
  cyan: "#6ee7ff",
};

const roleContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const roleItem: Variants = {
  hidden: { opacity: 0, x: 20 },
  show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 260, damping: 25 } },
};

const bullet: Variants = {
  hidden: { opacity: 0, x: 10, scale: 0.9 },
  show: { opacity: 1, x: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 22 } },
};

export function Experience() {
  const t = useT();
  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative bg-transparent px-4 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <div id="experience-heading">
          <SectionHeader tag={t.experience.tag} title={t.experience.titleA} highlight={t.experience.titleHighlight} />
        </div>

        <div className="relative mt-14">
          <motion.div
            className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#ff5ea8] via-[#c471ed] to-[#6ee7ff]"
            initial={{ scaleY: 0, transformOrigin: "top" }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />

          <div className="flex flex-col gap-12">
            {experienceMeta.map((role, i) => {
              const roleContent = t.experience.roles[i];
              return (
                <motion.div
                  key={i}
                  className="relative pl-10"
                  variants={roleContainer}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: false, margin: "-80px" }}
                >
                  <motion.span
                    className="absolute left-0 top-1.5 h-4 w-4 rounded-full"
                    style={{ background: colorMap[role.color], boxShadow: `0 0 15px ${colorMap[role.color]}` }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: [0, 1.4, 1] }}
                    viewport={{ once: false, margin: "-80px" }}
                    transition={{ delay: 0.2 + i * 0.3, duration: 0.6 }}
                  />

                  <motion.div variants={roleItem} className="flex items-baseline justify-between gap-2">
                    <h3 className="text-lg font-bold text-[var(--text-primary)] md:text-xl">{roleContent.title}</h3>
                    <span className="font-mono text-xs text-[var(--text-accent-cyan)] whitespace-nowrap">{role.period}</span>
                  </motion.div>
                  <motion.div variants={roleItem} className="mt-1 text-sm font-semibold" style={{ color: colorMap[role.color] }}>
                    {role.company}
                  </motion.div>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-muted)] md:text-sm">
                    {roleContent.points.map((p, j) => (
                      <motion.li key={j} variants={bullet} className="pl-3 relative">
                        <span className="absolute left-0 top-[0.5em] h-1 w-1 rounded-full" style={{ background: "var(--border-default)" }} />
                        {p}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
