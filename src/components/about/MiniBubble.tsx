import { motion } from "motion/react";
import { useMousePosition } from "@/hooks/useMousePosition";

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
  const morphDur = p.variant === "a" ? 11 : 9;
  const floatDur = 6 + (p.delay ?? 0);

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
        animation: `mini-roll-${p.variant} ${morphDur}s ease-in-out infinite ${p.delay ?? 0}s, blob-float ${floatDur}s ease-in-out infinite`,
      }}
      animate={{ x: x * (p.parallax ?? 8), y: y * (p.parallax ?? 8) }}
      transition={{ type: "spring", stiffness: 50, damping: 20 }}
    />
  );
}
