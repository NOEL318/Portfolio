import { useEffect, useState } from "react";

export function useMousePosition() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Skip on touch / coarse pointer devices — mousemove either never fires
    // or fires synthetically and burns battery updating spring physics.
    if (typeof window === "undefined") return;
    const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    if (isTouch) return;

    let rafId = 0;
    let nextX = 0;
    let nextY = 0;

    function onMove(e: MouseEvent) {
      nextX = (e.clientX / window.innerWidth - 0.5) * 2;
      nextY = (e.clientY / window.innerHeight - 0.5) * 2;
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        setPos({ x: nextX, y: nextY });
        rafId = 0;
      });
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return pos;
}
