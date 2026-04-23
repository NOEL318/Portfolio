import { motion } from "motion/react";
import { MonoLabel } from "@/components/common/MonoLabel";
import { useT } from "@/i18n/LanguageContext";

const companies = [
  { name: "Accurate.Media",  node: (<>Accurate<span className="text-[var(--text-accent-pink)]">.</span>Media</>), cls: "text-xl font-extrabold tracking-tight text-[var(--text-primary)] md:text-2xl" },
  { name: "Banco Azteca",    node: "Banco Azteca",  cls: "font-serif text-xl italic font-black text-[var(--text-primary)] md:text-2xl" },
  { name: "UDLAP",           node: (<>UDLAP <span className="text-[var(--text-accent-cyan)]">◆</span></>), cls: "text-xl font-extrabold text-[var(--text-primary)] md:text-2xl" },
  { name: "Grupo Salinas",   node: "Grupo Salinas", cls: "font-mono text-xl font-bold text-[var(--text-primary)] md:text-2xl" },
];

export function Companies() {
  const t = useT();
  return (
    <section className="relative border-y bg-transparent px-4 py-10 md:py-14" style={{ borderColor: "var(--border-subtle)" }}>
      <div className="mx-auto max-w-5xl text-center">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: false }} transition={{ duration: 0.5 }}>
          <MonoLabel>{t.companies.label}</MonoLabel>
        </motion.div>
        <div className="mt-6 flex flex-wrap items-center justify-around gap-6 md:gap-10">
          {companies.map((c, i) => (
            <motion.div
              key={c.name}
              className={c.cls}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-40px" }}
              transition={{ delay: 0.15 + i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {c.node}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
