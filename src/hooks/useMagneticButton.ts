"use client";

// ─────────────────────────────────────────────────────────────
// src/hooks/useMagneticButton.ts
// Adds a subtle magnetic pull effect to a button element.
// ─────────────────────────────────────────────────────────────

import { useRef, useCallback } from "react";

interface UseMagneticButtonReturn {
  ref: React.RefObject<HTMLElement | null>;
  onMouseMove: (e: React.MouseEvent<HTMLElement>) => void;
  onMouseLeave: () => void;
}

export function useMagneticButton(
  strength = 0.25
): UseMagneticButtonReturn {
  const ref = useRef<HTMLElement>(null);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * strength;
      const dy = (e.clientY - cy) * strength;
      el.style.transform = `translate(${dx}px,${dy}px) translateY(-2px)`;
    },
    [strength]
  );

  const onMouseLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = "";
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}
