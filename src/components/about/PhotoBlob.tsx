import { motion } from "motion/react";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useIsMobile } from "@/hooks/useIsMobile";

export function PhotoBlob({ src = "/me.jpeg", alt = "Noel" }: { src?: string; alt?: string }) {
  const { x, y } = useMousePosition();
  const isMobile = useIsMobile();

  const parallaxX = isMobile ? 0 : x * 10;
  const parallaxY = isMobile ? 0 : y * 10;

  return (
    <motion.div
      className="relative mx-auto aspect-square w-[260px] p-[5px] shadow-[0_30px_80px_-10px_rgba(196,113,237,0.5),0_0_60px_rgba(110,231,255,0.2)] md:w-[290px]"
      style={{
        background: "linear-gradient(135deg, #ff5ea8, #c471ed 40%, #6ee7ff 80%, #06d6a0)",
        animation: isMobile
          ? "wave-roll 16s ease-in-out infinite"
          : "wave-roll 13s ease-in-out infinite, blob-float 9s ease-in-out infinite",
        willChange: "transform, border-radius",
      }}
      animate={{ x: parallaxX, y: parallaxY }}
      transition={{ type: "spring", stiffness: 50, damping: 20 }}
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
