import { motion, type Variants } from "motion/react";
import { useClipboard } from "@/hooks/useClipboard";
import { content } from "@/data/content";
import { useT } from "@/i18n/LanguageContext";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 280, damping: 24 } },
};

export function ContactTerminal() {
  const t = useT();
  const copy = useClipboard();
  const c = content.contact;

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, margin: "-60px" }}
      className="rounded-2xl border p-5 font-mono text-xs leading-[1.9] md:p-6"
      style={{ background: "var(--terminal-bg)", borderColor: "var(--terminal-border)" }}
    >
      <motion.div variants={rowVariants} className="mb-3 flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
        <span className="ml-auto text-[10px]" style={{ color: "var(--terminal-prompt)" }}>{t.contact.terminalFileLabel}</span>
      </motion.div>

      <motion.div variants={rowVariants} style={{ color: "var(--terminal-prompt)" }}>
        <span className="text-[var(--text-accent-cyan)]">~</span>$ cat contact.json
      </motion.div>
      <motion.div variants={rowVariants} className="mt-1" style={{ color: "var(--terminal-output)" }}>{"{"}</motion.div>

      <Row k="email"    v={c.email}    copy={(v) => copy(v, t.contact.copyLabels.email)} />
      <Row k="github"   v={c.github}   copy={(v) => copy(`https://github.com/${v}`, t.contact.copyLabels.github)} />
      <Row k="linkedin" v={c.linkedin} copy={(v) => copy(`https://linkedin.com/in/${v}`, t.contact.copyLabels.linkedin)} />
      <Row k="phone"    v={c.phone}    copy={(v) => copy(v, t.contact.copyLabels.phone)} />
      <Row k="location" v={c.location} />

      <motion.div variants={rowVariants} className="ml-3" style={{ color: "var(--terminal-output)" }}>
        <span className="text-[var(--text-accent-pink)]">&quot;status&quot;</span>:{"  "}
        <span className="text-[var(--text-accent-green)]">&quot;{c.status}&quot;</span>{" "}
        <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-[#06d6a0] shadow-[0_0_8px_#06d6a0]" />
      </motion.div>
      <motion.div variants={rowVariants} style={{ color: "var(--terminal-output)" }}>{"}"}</motion.div>

      <motion.div variants={rowVariants} className="mt-3" style={{ color: "var(--terminal-prompt)" }}>
        <span className="text-[var(--text-accent-cyan)]">~</span>${" "}
        <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-[var(--text-accent-cyan)] [animation:blink_1s_step-end_infinite]" />
      </motion.div>

      <motion.div variants={rowVariants} className="mt-3 border-t pt-3 text-[10px] tracking-wide" style={{ borderColor: "var(--border-subtle)", color: "var(--terminal-prompt)" }}>
        {t.contact.terminalHint}
      </motion.div>
    </motion.div>
  );
}

function Row({ k, v, copy }: { k: string; v: string; copy?: (v: string) => void }) {
  const clickable = Boolean(copy);
  return (
    <motion.div variants={rowVariants} className="ml-3" style={{ color: "var(--terminal-output)" }}>
      <span className="text-[var(--text-accent-pink)]">&quot;{k}&quot;</span>:{"  "}
      <button
        type="button"
        onClick={() => copy?.(v)}
        disabled={!clickable}
        className={
          clickable
            ? "text-[var(--text-accent-yellow)] underline decoration-[var(--text-accent-yellow)]/30 underline-offset-2 hover:decoration-[var(--text-accent-yellow)]"
            : "text-[var(--text-accent-yellow)]"
        }
      >
        &quot;{v}&quot;
      </button>
      ,
    </motion.div>
  );
}
