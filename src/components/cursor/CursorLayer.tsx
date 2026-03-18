"use client";

// ─────────────────────────────────────────────────────────────
// src/components/cursor/CursorLayer.tsx
// Context-aware custom cursor: outer ring (lagged) + inner dot.
// States: default | text | project (shows "VER MÁS") | btn
// ─────────────────────────────────────────────────────────────

import { useEffect, useRef, useCallback } from "react";
import { useCursorContext } from "@/components/layout/RootShell";

export function CursorLayer() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  // Live mouse position (no state — avoids re-renders)
  const mouse = useRef({ x: 0, y: 0 });
  // Lagged ring position
  const ring = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  const { state } = useCursorContext();

  // ── Mouse tracking ──────────────────────────────────────────
  const onMouseMove = useCallback((e: MouseEvent) => {
    mouse.current = { x: e.clientX, y: e.clientY };
    // Inner dot follows instantly
    if (innerRef.current) {
      innerRef.current.style.left = `${e.clientX}px`;
      innerRef.current.style.top = `${e.clientY}px`;
    }
    if (labelRef.current) {
      labelRef.current.style.left = `${e.clientX}px`;
      labelRef.current.style.top = `${e.clientY}px`;
    }
  }, []);

  // ── RAF loop for lagged outer ring ─────────────────────────
  const animate = useCallback(() => {
    ring.current.x += (mouse.current.x - ring.current.x) * 0.1;
    ring.current.y += (mouse.current.y - ring.current.y) * 0.1;
    if (outerRef.current) {
      outerRef.current.style.left = `${ring.current.x}px`;
      outerRef.current.style.top = `${ring.current.y}px`;
    }
    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [onMouseMove, animate]);

  // ── Click pulse ─────────────────────────────────────────────
  useEffect(() => {
    const onDown = () => {
      if (outerRef.current)
        outerRef.current.style.transform = "translate(-50%,-50%) scale(.82)";
    };
    const onUp = () => {
      if (outerRef.current)
        outerRef.current.style.transform = "translate(-50%,-50%) scale(1)";
    };
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  // ── Derive styles from cursor state ─────────────────────────
  const outerStyle = (() => {
    switch (state) {
      case "text":
        return {
          width: "2px",
          height: "22px",
          borderRadius: "1px",
          background: "rgba(255,255,255,.9)",
          borderColor: "transparent",
        };
      case "project":
        return {
          width: "72px",
          height: "72px",
          background: "rgba(255,255,255,.08)",
          borderColor: "rgba(255,255,255,.6)",
        };
      case "btn":
        return {
          width: "12px",
          height: "12px",
          background: "rgba(255,255,255,.9)",
          borderColor: "transparent",
        };
      default:
        return {
          width: "36px",
          height: "36px",
          background: "transparent",
          borderColor: "rgba(255,255,255,.35)",
        };
    }
  })();

  return (
    <>
      {/* ── Outer ring (lagged) ── */}
      <div
        ref={outerRef}
        aria-hidden
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          borderRadius: "50%",
          border: "1.5px solid rgba(255,255,255,.35)",
          pointerEvents: "none",
          zIndex: 9999,
          transform: "translate(-50%,-50%)",
          mixBlendMode: "difference",
          transition:
            "width .35s cubic-bezier(0.34,1.56,0.64,1), height .35s cubic-bezier(0.34,1.56,0.64,1), border-color .25s, background .25s, border-radius .3s",
          ...outerStyle,
        }}
      />

      {/* ── Inner dot (instant) ── */}
      <div
        ref={innerRef}
        aria-hidden
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "5px",
          height: "5px",
          background: "#fff",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 10000,
          transform: "translate(-50%,-50%)",
          opacity: state === "text" || state === "btn" ? 0 : 1,
          transition: "opacity .15s",
        }}
      />

      {/* ── "VER MÁS" label (project state) ── */}
      <div
        ref={labelRef}
        aria-hidden
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 10001,
          transform: "translate(-50%,-50%)",
          fontFamily: "var(--font-mono)",
          fontSize: "0.55rem",
          letterSpacing: "0.14em",
          color: "#fff",
          textTransform: "uppercase",
          opacity: state === "project" ? 1 : 0,
          transition: "opacity .2s",
          whiteSpace: "nowrap",
          userSelect: "none",
        }}
      >
        VER MÁS
      </div>
    </>
  );
}
