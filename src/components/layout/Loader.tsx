"use client";

// ─────────────────────────────────────────────────────────────
// src/components/layout/Loader.tsx
// Intro loader with name + progress bar.
// Mounts fixed, then fades out after ~2s.
// ─────────────────────────────────────────────────────────────

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data";

export function Loader() {
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setOut(true), 2000);
    const t2 = setTimeout(() => setGone(true), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (gone) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[8000] flex flex-col items-center justify-center gap-8 bg-[var(--bg)] transition-opacity duration-700",
        out ? "opacity-0 pointer-events-none" : "opacity-100"
      )}
    >
      <p
        className="font-serif font-semibold text-4xl tracking-tight text-[var(--text)]"
        style={{ animation: "fadeIn .6s var(--ease-out) .2s both" }}
      >
        {siteConfig.name}
      </p>

      <div
        className="w-44 h-px bg-white/10 overflow-hidden"
        style={{ animation: "fadeIn .4s ease .5s both" }}
      >
        <div
          className="h-full w-0 bg-[var(--text)]"
          style={{ animation: "loadBar 1.4s var(--ease-out) .6s forwards" }}
        />
      </div>
    </div>
  );
}
