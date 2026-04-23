import { motion } from "motion/react";
import { GradientText } from "./GradientText";
import { MonoLabel } from "./MonoLabel";

export function SectionHeader({
  tag, title, highlight, centered = true,
}: { tag: string; title: string; highlight?: string; centered?: boolean }) {
  return (
    <motion.div
      className={centered ? "text-center" : ""}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <MonoLabel>{tag}</MonoLabel>
      <h2 className="mt-2 text-4xl font-black tracking-[-0.04em] text-[var(--text-primary)] md:text-5xl lg:text-[52px]">
        {title} {highlight && <GradientText>{highlight}</GradientText>}
      </h2>
    </motion.div>
  );
}
