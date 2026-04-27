import { motion } from "motion/react";
import type { TechLogo } from "@/data/tech-logos";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useIsMobile, useReducedMotion } from "@/hooks/useIsMobile";
import { useTheme } from "@/theme/ThemeContext";

export function FloatingLogo({ logo, parallaxStrength = 12 }: { logo: TechLogo; parallaxStrength?: number }) {
  const { x, y } = useMousePosition();
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();
  const { theme } = useTheme();
  const svgUrl = `https://cdn.jsdelivr.net/npm/simple-icons@13/icons/${logo.slug}.svg`;
  const size = isMobile && logo.mobileSize ? logo.mobileSize : logo.size;
  const top = isMobile && logo.mobileTop ? logo.mobileTop : logo.top;
  const left = isMobile && (logo.mobileLeft || logo.mobileRight) ? logo.mobileLeft : logo.left;
  const right = isMobile && (logo.mobileLeft || logo.mobileRight) ? logo.mobileRight : logo.right;
  const iconSize = Math.round(size * 0.5);

  const resolvedColor = logo.themed
    ? theme === "dark" ? "#ffffff" : "#181717"
    : logo.color;

  const heavy = isMobile || reduced;
  const parallaxX = heavy ? 0 : x * parallaxStrength;
  const parallaxY = heavy ? 0 : y * parallaxStrength;

  return (
    <motion.div
      className="absolute flex items-center justify-center rounded-2xl"
      style={{
        top,
        left,
        right,
        width: size,
        height: size,
        background: `radial-gradient(circle at 30% 30%, ${resolvedColor}26, var(--surface))`,
        border: `1px solid ${resolvedColor}55`,
        boxShadow: heavy
          ? `0 8px 16px -8px ${resolvedColor}55`
          : `0 20px 40px -10px ${resolvedColor}66`,
        backdropFilter: heavy ? undefined : "blur(6px)",
        WebkitBackdropFilter: heavy ? undefined : "blur(6px)",
        ["--rot" as never]: `${logo.rotate}deg`,
        animation: heavy
          ? undefined
          : `${logo.anim} ${8 + logo.delay}s ease-in-out ${logo.delay + 0.8}s infinite`,
        willChange: heavy ? undefined : "transform",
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
        x: { type: "spring", stiffness: 35, damping: 22 },
        y: { type: "spring", stiffness: 35, damping: 22 },
      }}
      whileHover={heavy ? undefined : { scale: 1.12, transition: { type: "spring", stiffness: 280, damping: 18 } }}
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
