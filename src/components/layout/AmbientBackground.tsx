import { useIsMobile, useReducedMotion } from "@/hooks/useIsMobile";

type Blob = {
  color: string;
  size: number;
  top: string;
  left?: string;
  right?: string;
  delay: number;
  dur: number;
};

// Reduced from 8 blobs / blur(80px) — that combo was the main GPU hot-spot
// and was overheating low-end devices. 4 blobs at blur(40px) keeps the look
// while letting the GPU breathe.
const blobs: Blob[] = [
  { color: "#ff5ea8", size: 520, top: "5%",   left: "-8%",   delay: 0, dur: 26 },
  { color: "#c471ed", size: 560, top: "60%",  right: "-10%", delay: 3, dur: 30 },
  { color: "#6ee7ff", size: 460, top: "130%", left: "20%",   delay: 1, dur: 28 },
  { color: "#06d6a0", size: 480, top: "200%", right: "5%",   delay: 4, dur: 32 },
];

const mobileBlobs: Blob[] = [
  { color: "#ff5ea8", size: 280, top: "10%",  left: "-20%", delay: 0, dur: 0 },
  { color: "#6ee7ff", size: 300, top: "90%",  right: "-15%", delay: 0, dur: 0 },
  { color: "#c471ed", size: 260, top: "180%", left: "20%",  delay: 0, dur: 0 },
];

export function AmbientBackground() {
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();

  if (isMobile || reduced) {
    return (
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {mobileBlobs.map((b, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              top: b.top,
              left: b.left,
              right: b.right,
              width: b.size,
              height: b.size,
              background: `radial-gradient(circle, ${b.color} 0%, transparent 65%)`,
              filter: "blur(28px)",
              opacity: "var(--ambient-opacity, 0.22)",
              transform: "translateZ(0)",
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {blobs.map((b, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            top: b.top,
            left: b.left,
            right: b.right,
            width: b.size,
            height: b.size,
            background: `radial-gradient(circle, ${b.color} 0%, transparent 65%)`,
            filter: "blur(40px)",
            opacity: "var(--ambient-opacity, 0.28)",
            animation: `ambient-drift ${b.dur}s ease-in-out ${b.delay}s infinite`,
            transform: "translateZ(0)",
          }}
        />
      ))}
    </div>
  );
}
