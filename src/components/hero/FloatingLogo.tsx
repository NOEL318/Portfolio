import { motion } from "motion/react";
import type { TechLogo } from "@/data/tech-logos";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useIsMobile } from "@/hooks/useIsMobile";
import { useTheme } from "@/theme/ThemeContext";

export function FloatingLogo({ logo, parallaxStrength = 15 }: { logo: TechLogo; parallaxStrength?: number }) {
  const { x, y } = useMousePosition();
  const isMobile = useIsMobile();
  const { theme } = useTheme();
  const svgUrl = `https://cdn.jsdelivr.net/npm/simple-icons@13/icons/${logo.slug}.svg`;
  const iconSize = Math.round(logo.size * 0.5);

  const resolvedColor = logo.themed
    ? theme === "dark" ? "#ffffff" : "#181717"
    : logo.color;

  const parallaxX = isMobile ? 0 : x * parallaxStrength;
  const parallaxY = isMobile ? 0 : y * parallaxStrength;

  return (
    <motion.div
      className="absolute flex items-center justify-center rounded-2xl"
      style={{
        top: logo.top,
        left: logo.left,
        right: logo.right,
        width: logo.size,
        height: logo.size,
        background: `radial-gradient(circle at 30% 30%, ${resolvedColor}26, var(--surface))`,
        border: `1px solid ${resolvedColor}55`,
        boxShadow: isMobile
          ? `0 10px 20px -8px ${resolvedColor}55`
          : `0 20px 40px -10px ${resolvedColor}66`,
        backdropFilter: isMobile ? undefined : "blur(6px)",
        WebkitBackdropFilter: isMobile ? undefined : "blur(6px)",
        ["--rot" as never]: `${logo.rotate}deg`,
        animation: `${logo.anim} ${6 + logo.delay}s ease-in-out ${logo.delay + 0.8}s infinite`,
        willChange: "transform",
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: 1,
        scale: 1,
        x: parallaxX,
        y: parallaxY,
      }}
      transition={{
        opacity: { duration: 0.4, delay: 0.8 + logo.delay * 0.6 },
        scale: { type: "spring", stiffness: 220, damping: 15, delay: 0.8 + logo.delay * 0.6 },
        x: { type: "spring", stiffness: 50, damping: 20 },
        y: { type: "spring", stiffness: 50, damping: 20 },
      }}
      whileHover={isMobile ? undefined : { scale: 1.15, transition: { type: "spring", stiffness: 300, damping: 15 } }}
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
