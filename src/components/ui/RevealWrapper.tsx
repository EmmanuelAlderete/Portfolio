"use client";

// ─────────────────────────────────────────────────────────────
// src/components/ui/RevealWrapper.tsx
// Wraps children with a scroll-triggered slide-up + fade reveal.
// Uses IntersectionObserver (no heavy library needed).
// ─────────────────────────────────────────────────────────────

import React from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

interface RevealWrapperProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // ms
  as?: React.ElementType;
}

export function RevealWrapper({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: RevealWrapperProps) {
  const { ref, inView } = useScrollReveal<HTMLDivElement>();

  return (
    <Tag
      ref={ref}
      className={cn(className)}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : "translateY(24px) scale(0.975)",
        transition: `opacity .75s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform .75s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </Tag>
  );
}
