import { motion } from "motion/react";
import { useT } from "@/i18n/LanguageContext";

export function TerminalIntro() {
  const t = useT();
  return (
    <section className="relative bg-transparent px-4 py-16 md:py-24">
      <div
        className="mx-auto max-w-3xl rounded-2xl border p-6 font-mono text-sm leading-loose md:p-8"
        style={{
          background: "var(--terminal-bg)",
          borderColor: "var(--terminal-border)",
        }}
      >
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          <span className="ml-auto text-[10px]" style={{ color: "var(--terminal-prompt)" }}>{t.terminal.file}</span>
        </div>
        {t.terminal.lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 4 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ delay: i * 0.4, duration: 0.3 }}
          >
            <div style={{ color: "var(--terminal-prompt)" }}>
              <span className="text-[var(--text-accent-cyan)]">noel@macbook</span>
              <span>:</span>
              <span className="text-[var(--text-accent-purple)]">~</span>
              <span>$ {line.cmd}</span>
            </div>
            <div className="mt-1 ml-3" style={{ color: "var(--terminal-output)" }}>{line.out}</div>
            <div className="h-3" />
          </motion.div>
        ))}
        <div style={{ color: "var(--terminal-prompt)" }}>
          <span className="text-[var(--text-accent-cyan)]">noel@macbook</span>:<span className="text-[var(--text-accent-purple)]">~</span>$
          <span className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 bg-[var(--text-accent-cyan)] [animation:blink_1s_step-end_infinite]" />
        </div>
      </div>
    </section>
  );
}
