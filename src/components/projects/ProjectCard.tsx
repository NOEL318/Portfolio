import { motion, type Variants } from "motion/react";
import type { ProjectMeta } from "@/data/projects";

const sizeClass: Record<ProjectMeta["size"], string> = {
  featured: "md:col-span-2 md:row-span-2",
  tall: "md:row-span-2",
  small: "",
};

const card: Variants = {
  hidden: { opacity: 0, scale: 0.7, y: 30 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 200, damping: 20 } },
};

export function ProjectCard({
  project, labelPrefix, description,
}: { project: ProjectMeta; labelPrefix: string; description: string }) {
  const { accent } = project;
  return (
    <motion.a
      href={project.demo ?? project.repo}
      target="_blank"
      rel="noopener noreferrer"
      variants={card}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={`relative overflow-hidden rounded-2xl border p-4 md:p-5 ${sizeClass[project.size]}`}
      style={{
        background: `linear-gradient(135deg, ${accent}1f, var(--surface) 80%)`,
        borderColor: `${accent}55`,
        minHeight: project.size === "small" ? 160 : 180,
      }}
    >
      {project.featured && (
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-[40px]"
          style={{ background: `radial-gradient(circle, ${accent}55, transparent)` }}
        />
      )}
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="flex items-start justify-between">
            <span className="font-mono text-[9px] font-semibold tracking-[0.1em]" style={{ color: accent }}>
              {labelPrefix}
            </span>
            <span className="text-xs text-[var(--text-muted)]">↗</span>
          </div>
          <h3 className={`mt-2 font-bold leading-tight text-[var(--text-primary)] ${
            project.size === "featured" ? "text-2xl md:text-3xl font-black tracking-tight" :
            project.size === "tall" ? "text-xl font-extrabold" : "text-base"
          }`}>
            {project.name}
          </h3>
          <p className={`mt-2 leading-relaxed text-[var(--text-muted)] ${project.size === "featured" ? "text-sm" : "text-xs"}`}>
            {description}
          </p>
        </div>
        <div className="mt-3 flex flex-wrap gap-1">
          {project.tags.map((tg) => (
            <span
              key={tg}
              className="rounded px-1.5 py-0.5 font-mono text-[9px] text-[var(--text-secondary)]"
              style={{ background: "var(--border-subtle)" }}
            >
              {tg}
            </span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}
