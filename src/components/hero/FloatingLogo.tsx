import { motion } from "motion/react";
import type { TechLogo } from "@/data/tech-logos";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useTheme } from "@/theme/ThemeContext";

export function FloatingLogo({ logo, parallaxStrength = 15 }: { logo: TechLogo; parallaxStrength?: number }) {
  const { x, y } = useMousePosition();
  const { theme } = useTheme();
  const svgUrl = `https://cdn.jsdelivr.net/npm/simple-icons@13/icons/${logo.slug}.svg`;
  const iconSize = Math.round(logo.size * 0.5);

  // Themed logos (GitHub, Next.js, Vercel) resolve to white in dark, near-black in light.
  const resolvedColor = logo.themed
    ? theme === "dark" ? "#ffffff" : "#181717"
    : logo.color;

  return (
    <motion.div
      className="absolute flex items-center justify-center rounded-2xl backdrop-blur"
      style={{
        top: logo.top,
        left: logo.left,
        right: logo.right,
        width: logo.size,
        height: logo.size,
        background: `radial-gradient(circle at 30% 30%, ${resolvedColor}26, var(--surface))`,
        border: `1px solid ${resolvedColor}55`,
        boxShadow: `0 20px 40px -10px ${resolvedColor}66`,
        ["--rot" as never]: `${logo.rotate}deg`,
        animation: `${logo.anim} ${6 + logo.delay}s ease-in-out ${logo.delay + 0.8}s infinite`,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: 1,
        scale: 1,
        x: x * parallaxStrength,
        y: y * parallaxStrength,
      }}
      transition={{
        opacity: { duration: 0.4, delay: 0.8 + logo.delay * 0.6 },
        scale: { type: "spring", stiffness: 220, damping: 15, delay: 0.8 + logo.delay * 0.6 },
        x: { type: "spring", stiffness: 50, damping: 20 },
        y: { type: "spring", stiffness: 50, damping: 20 },
      }}
      whileHover={{ scale: 1.15, transition: { type: "spring", stiffness: 300, damping: 15 } }}
    >
      <div
        aria-label={logo.name}
        role="img"
        style={{
          width: iconSize,
          height: iconSize,
          backgroundColor: resolvedColor,
          WebkitMaskImage: `url(${svgUrl})`,
          maskImage: `url(${svgUrl})`,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskSize: "contain",
          maskSize: "contain",
        }}
      />
    </motion.div>
  );
}
