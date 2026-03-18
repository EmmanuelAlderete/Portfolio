"use client";

// ─────────────────────────────────────────────────────────────
// src/components/layout/RootShell.tsx
// Client-side shell: provides CursorContext, Loader, Header,
// Footer, Spotlight and the radial bg. Wraps all page content.
// ─────────────────────────────────────────────────────────────

import React, { createContext, useContext, useState } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Loader } from "./Loader";
import { CursorLayer } from "@/components/cursor/CursorLayer";
import { Spotlight } from "@/components/cursor/Spotlight";
import type { CursorState } from "@/hooks/useCursor";

// ── CursorContext (shared across all components) ──────────────
interface CursorContextValue {
  state: CursorState;
  set: (s: CursorState) => void;
  reset: () => void;
}

export const CursorContext = createContext<CursorContextValue>({
  state: "default",
  set: () => {},
  reset: () => {},
});

export function useCursorContext() {
  return useContext(CursorContext);
}

// ── RootShell ─────────────────────────────────────────────────
interface RootShellProps {
  children: React.ReactNode;
}

export function RootShell({ children }: RootShellProps) {
  const [cursorState, setCursorState] = useState<CursorState>("default");

  const cursorCtx: CursorContextValue = {
    state: cursorState,
    set: setCursorState,
    reset: () => setCursorState("default"),
  };

  return (
    <CursorContext.Provider value={cursorCtx}>
      {/* ── Overlays (fixed, pointer-events:none) ── */}
      <CursorLayer />
      <Spotlight />

      {/* ── Radial background ── */}
      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          background: `
            radial-gradient(ellipse 80% 60% at 50% -10%, rgba(255,255,255,.03), transparent),
            radial-gradient(ellipse 40% 40% at 80% 80%, rgba(139,92,246,.04), transparent),
            var(--bg)
          `,
          pointerEvents: "none",
        }}
      />

      {/* ── Loader ── */}
      <Loader />

      {/* ── Page structure ── */}
      <div style={{ position: "relative", zIndex: 2 }}>
        <Header />
        {children}
        <Footer />
      </div>
    </CursorContext.Provider>
  );
}
