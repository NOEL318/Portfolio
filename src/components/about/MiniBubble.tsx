import { motion } from "motion/react";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useIsMobile, useReducedMotion } from "@/hooks/useIsMobile";

export type MiniBubbleProps = {
  size: number;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  colorFrom: string;
  colorMid: string;
  colorTo: string;
  variant: "a" | "b";
  delay?: number;
  parallax?: number;
};

export function MiniBubble(p: MiniBubbleProps) {
  const { x, y } = useMousePosition();
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();

  const morphDur = p.variant === "a" ? 14 : 12;
  const heavy = isMobile || reduced;

  const parallaxX = heavy ? 0 : x * (p.parallax ?? 6);
  const parallaxY = heavy ? 0 : y * (p.parallax ?? 6);

  return (
    <motion.div
      className="absolute"
      style={{
        top: p.top,
        bottom: p.bottom,
        left: p.left,
        right: p.right,
        width: p.size,
        height: p.size,
        background: `radial-gradient(circle at 30% 30%, ${p.colorFrom}, ${p.colorMid} 60%, ${p.colorTo})`,
        boxShadow: `0 ${p.size / 5}px ${p.size / 2}px ${p.colorMid}55, inset ${-p.size / 10}px ${-p.size / 10}px ${p.size / 5}px rgba(0,0,0,0.2)`,
        borderRadius: heavy ? "52% 58% 42% 48% / 55% 48% 52% 45%" : undefined,
        animation: heavy
          ? undefined
          : `mini-roll-${p.variant} ${morphDur}s ease-in-out infinite ${p.delay ?? 0}s`,
      }}
      animate={{ x: parallaxX, y: parallaxY }}
      transition={{ type: "spring", stiffness: 40, damping: 22 }}
    />
  );
}
