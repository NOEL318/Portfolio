import { cn } from "@/lib/utils";
import { useIsMobile, useReducedMotion } from "@/hooks/useIsMobile";

export function GradientText({
  children,
  className,
  animate = true,
}: { children: React.ReactNode; className?: string; animate?: boolean }) {
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();
  const shouldAnimate = animate && !isMobile && !reduced;

  return (
    <span
      className={cn(
        "bg-gradient-to-r from-[#ff5ea8] via-[#c471ed] to-[#6ee7ff] bg-clip-text text-transparent",
        shouldAnimate && "bg-[length:200%_auto] [animation:shine_6s_linear_infinite]",
        className
      )}
    >
      {children}
    </span>
  );
}
