import { cn } from "@/lib/utils";

export function GradientText({
  children,
  className,
  animate = true,
}: { children: React.ReactNode; className?: string; animate?: boolean }) {
  return (
    <span
      className={cn(
        "bg-gradient-to-r from-[#ff5ea8] via-[#c471ed] to-[#6ee7ff] bg-clip-text text-transparent",
        animate && "bg-[length:200%_auto] [animation:shine_4s_linear_infinite]",
        className
      )}
    >
      {children}
    </span>
  );
}
