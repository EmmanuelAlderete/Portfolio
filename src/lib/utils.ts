// ─────────────────────────────────────────────────────────────
// src/lib/utils.ts
// Shared utility functions
// ─────────────────────────────────────────────────────────────

import { clsx, type ClassValue } from "clsx";

/** Merge Tailwind + conditional class names */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/**
 * Map an AccentKey to its CSS variable / hex color.
 * Used for dynamic inline styles (particles, borders, etc.)
 */
export const accentMap = {
  em: { css: "var(--accent-em)", hex: "#10b981" },
  co: { css: "var(--accent-co)", hex: "#3b82f6" },
  am: { css: "var(--accent-am)", hex: "#f59e0b" },
  ro: { css: "var(--accent-ro)", hex: "#f43f5e" },
  li: { css: "var(--accent-li)", hex: "#8b5cf6" },
} as const;

/** Clamp a number between min and max */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Linear interpolation */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
