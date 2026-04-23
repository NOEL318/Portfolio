import { motion, type Variants } from "motion/react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projectsMeta } from "@/data/projects";
import { useT } from "@/i18n/LanguageContext";

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export function Projects() {
  const t = useT();
  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative bg-transparent px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div id="projects-heading">
          <SectionHeader tag={t.projects.tag} title={t.projects.titleA} highlight={t.projects.titleHighlight} />
        </div>

        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, margin: "-80px" }}
          className="mt-12 grid gap-3 md:grid-cols-4 md:auto-rows-[160px]"
        >
          {projectsMeta.map((p, i) => (
            <ProjectCard
              key={p.name}
              project={p}
              labelPrefix={t.projects.items[i].labelPrefix}
              description={t.projects.items[i].description}
            />
          ))}
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-60px" }}
            transition={{ delay: 0.4, duration: 0.6 }}
            whileHover={{ scale: 1.01 }}
            href="https://github.com/NOEL318"
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-full flex items-center justify-between rounded-2xl border p-4 md:p-5"
            style={{
              background: "linear-gradient(90deg, rgba(255,94,168,0.08), rgba(196,113,237,0.08), rgba(110,231,255,0.05))",
              borderColor: "var(--border-default)",
            }}
          >
            <div>
              <div className="font-mono text-[11px] text-[var(--text-muted)]">{t.projects.ctaHint}</div>
              <div className="mt-1 text-sm font-bold text-[var(--text-primary)] md:text-base">{t.projects.ctaText}</div>
            </div>
            <span className="whitespace-nowrap rounded-xl bg-gradient-to-br from-[#ff5ea8] to-[#c471ed] px-4 py-2 font-mono text-xs font-bold text-white">
              github.com/NOEL318 ↗
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
