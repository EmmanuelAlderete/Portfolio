// ─────────────────────────────────────────────────────────────
// src/components/ui/TechPill.tsx
// Crystal pill with project accent color. Server Component.
// ─────────────────────────────────────────────────────────────

import { accentMap } from "@/lib/utils";
import type { AccentKey } from "@/types";

interface TechPillProps {
  label: string;
  accent?: AccentKey;
}

export function TechPill({ label, accent }: TechPillProps) {
  const color = accent ? accentMap[accent].hex : "rgba(255,255,255,0.4)";
  const borderAlpha = accent ? "0.25" : "0.08";
  const bgAlpha = accent ? "0.07" : "0.04";

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.3rem",
        fontFamily: "var(--font-mono)",
        fontSize: "0.62rem",
        letterSpacing: "0.04em",
        padding: "0.26rem 0.6rem",
        borderRadius: "100px",
        border: `1px solid ${color.replace(")", `, ${borderAlpha})`).replace("rgb", "rgba")}`,
        background: `${color}${Math.round(Number(bgAlpha) * 255).toString(16).padStart(2, "0")}`,
        color,
        transition: "border-color .2s, color .2s, background .2s",
      }}
    >
      {label}
    </span>
  );
}
