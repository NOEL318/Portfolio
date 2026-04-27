export function StatusPill({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 backdrop-blur"
      style={{
        borderColor: "color-mix(in oklab, var(--text-accent-cyan) 35%, transparent)",
        background: "color-mix(in oklab, var(--text-accent-cyan) 10%, transparent)",
      }}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-accent-cyan)] shadow-[0_0_10px_var(--text-accent-cyan)] [animation:pulse-dot_4s_ease-in-out_infinite]" />
      <span className="font-mono text-[11px] tracking-[0.05em] text-[var(--text-accent-cyan)]">{children}</span>
    </div>
  );
}
