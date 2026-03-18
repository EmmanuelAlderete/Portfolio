"use client";

// ─────────────────────────────────────────────────────────────
// src/components/cursor/Spotlight.tsx
// Radial gradient that follows the mouse — creates the
// "light source" atmosphere over the dark background.
// ─────────────────────────────────────────────────────────────

import { useEffect, useRef } from "react";

export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!ref.current) return;
      ref.current.style.background = `radial-gradient(800px circle at ${e.clientX}px ${e.clientY}px, rgba(255,255,255,.025), transparent 70%)`;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1,
        pointerEvents: "none",
        background:
          "radial-gradient(800px circle at 50% 50%, rgba(255,255,255,.025), transparent 70%)",
      }}
    />
  );
}
