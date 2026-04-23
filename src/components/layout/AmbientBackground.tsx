import { motion } from "motion/react";

const blobs = [
  { color: "#ff5ea8", size: 600, top: "5%",   left: "-8%",  delay: 0,  dur: 18 },
  { color: "#c471ed", size: 700, top: "30%",  right: "-10%", delay: 2,  dur: 22 },
  { color: "#6ee7ff", size: 550, top: "60%",  left: "10%",  delay: 4,  dur: 20 },
  { color: "#06d6a0", size: 520, top: "85%",  right: "5%",   delay: 1,  dur: 24 },
  { color: "#ffd166", size: 420, top: "120%", left: "35%",  delay: 3,  dur: 26 },
  { color: "#c471ed", size: 480, top: "150%", left: "-5%",  delay: 0,  dur: 22 },
  { color: "#ff5ea8", size: 560, top: "180%", right: "0%",   delay: 5,  dur: 20 },
  { color: "#6ee7ff", size: 500, top: "215%", left: "40%",  delay: 2,  dur: 25 },
];

export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            top: b.top,
            left: b.left,
            right: b.right,
            width: b.size,
            height: b.size,
            background: `radial-gradient(circle, ${b.color} 0%, transparent 65%)`,
            filter: "blur(80px)",
            opacity: "var(--ambient-opacity, 0.28)",
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -25, 15, 0],
            scale: [1, 1.08, 0.95, 1],
          }}
          transition={{
            duration: b.dur,
            delay: b.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
