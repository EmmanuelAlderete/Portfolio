"use client";

// ─────────────────────────────────────────────────────────────
// src/components/ui/MagneticButton.tsx
// Button with magnetic pull effect + glossy wave on hover.
// ─────────────────────────────────────────────────────────────

import React, { useRef } from "react";
import { useCursorContext } from "@/components/layout/RootShell";
import { cn } from "@/lib/utils";

interface MagneticButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "ghost";
  strength?: number;
}

export function MagneticButton({
  variant = "primary",
  strength = 0.25,
  className,
  children,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const { set, reset } = useCursorContext();

  const onMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * strength;
    const dy = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate(${dx}px,${dy}px) translateY(-2px)`;
  };

  const onMouseLeave = () => {
    if (ref.current) ref.current.style.transform = "";
    reset();
  };

  const base =
    "relative inline-flex items-center gap-2 font-mono text-[0.72rem] tracking-[0.1em] uppercase rounded-full px-6 py-3 overflow-hidden transition-[box-shadow] duration-300";

  const variants = {
    primary:
      "bg-white/90 text-[#080808] font-medium hover:shadow-[0_8px_32px_rgba(255,255,255,.15)]",
    ghost:
      "bg-transparent text-white/55 border border-white/12 hover:text-[var(--text)] hover:border-white/25",
  };

  return (
    <a
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseEnter={() => set("btn")}
      onMouseLeave={onMouseLeave}
      className={cn(base, variants[variant], className)}
      style={{ cursor: "none" }}
      {...props}
    >
      {/* Glossy wave */}
      <span
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(105deg,transparent 40%,rgba(255,255,255,.13),transparent 60%)",
          transform: "translateX(-100%)",
          transition: "transform .5s cubic-bezier(0.16,1,0.3,1)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLSpanElement).style.transform =
            "translateX(100%)";
        }}
      />
      {children}
    </a>
  );
}
