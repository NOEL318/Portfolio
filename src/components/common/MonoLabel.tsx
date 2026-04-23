import { cn } from "@/lib/utils";

export function MonoLabel({
  children,
  className,
  color = "cyan",
}: { children: React.ReactNode; className?: string; color?: "cyan" | "pink" | "green" }) {
  const map = {
    cyan: "text-[var(--text-accent-cyan)]",
    pink: "text-[var(--text-accent-pink)]",
    green: "text-[var(--text-accent-green)]",
  };
  return (
    <div className={cn("font-mono text-[11px] tracking-[0.15em] uppercase", map[color], className)}>
      {children}
    </div>
  );
}
