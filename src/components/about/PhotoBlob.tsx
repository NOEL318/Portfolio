import { motion } from "motion/react";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useIsMobile, useReducedMotion } from "@/hooks/useIsMobile";

export function PhotoBlob({ src = "/me.jpeg", alt = "Noel" }: { src?: string; alt?: string }) {
  const { x, y } = useMousePosition();
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();

  const parallaxX = isMobile ? 0 : x * 8;
  const parallaxY = isMobile ? 0 : y * 8;

  // On mobile / reduced-motion the morphing border-radius animation is the
  // most expensive thing on the page (paint + layout each frame). Drop it.
  const animation =
    isMobile || reduced
      ? undefined
      : "wave-roll 18s ease-in-out infinite";

  return (
    <motion.div
      className="relative mx-auto aspect-square w-[260px] p-[5px] shadow-[0_30px_80px_-10px_rgba(196,113,237,0.5),0_0_60px_rgba(110,231,255,0.2)] md:w-[290px]"
      style={{
        background: "linear-gradient(135deg, #ff5ea8, #c471ed 40%, #6ee7ff 80%, #06d6a0)",
        borderRadius: animation ? undefined : "50% 60% 40% 50% / 55% 50% 50% 45%",
        animation,
        willChange: animation ? "border-radius" : undefined,
      }}
      animate={{ x: parallaxX, y: parallaxY }}
      transition={{ type: "spring", stiffness: 40, damping: 22 }}
    >
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden text-6xl text-white/40"
        style={{
          background: "radial-gradient(circle at 35% 30%, #4a3a5a 0%, #1a1a24 70%)",
          borderRadius: "inherit",
        }}
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div
          className="pointer-events-none absolute left-[12%] top-[8%] h-[28%] w-[40%]"
          style={{ background: "radial-gradient(ellipse, rgba(255,255,255,0.25), transparent 70%)" }}
        />
      </div>
    </motion.div>
  );
}
