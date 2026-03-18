"use client";

// ─────────────────────────────────────────────────────────────
// src/components/sections/HeroSection.tsx
// Full-viewport hero: planet arc, editorial headline,
// typewriter role and animated CTA buttons.
// ─────────────────────────────────────────────────────────────

import { useEffect, useRef } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useCursorContext } from "@/components/layout/RootShell";
import { useTypewriter } from "@/hooks/useTypewriter";
import { roles, siteConfig } from "@/data";

export function HeroSection() {
  const { set, reset } = useCursorContext();
  const planetRef = useRef<HTMLDivElement>(null);
  const roleText = useTypewriter({ words: roles });

  // Parallax planet on mouse move
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!planetRef.current) return;
      const dx = (e.clientX / window.innerWidth - 0.5) * 20;
      planetRef.current.style.transform = `translateX(calc(-50% + ${dx}px)) rotate(${dx}deg)`;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      id="home"
      style={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "8rem 2rem 4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Planet arc */}
      <div
        ref={planetRef}
        aria-hidden
        style={{
          position: "absolute",
          bottom: "-20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "min(900px, 130vw)",
          height: "min(900px, 130vw)",
          borderRadius: "50%",
          background:
            "conic-gradient(from 180deg at 50% 50%, transparent 60%, rgba(120,80,255,.08) 72%, rgba(20,180,220,.12) 84%, rgba(100,60,200,.06) 96%, transparent 100%)",
          filter: "blur(40px)",
          pointerEvents: "none",
          animation: "planetSpin 20s linear infinite",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: "-22%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "min(780px, 115vw)",
          height: "min(780px, 115vw)",
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,.07)",
          pointerEvents: "none",
        }}
      />

      {/* Status badge */}
      <a
        href="#work"
        onMouseEnter={() => set("btn")}
        onMouseLeave={reset}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          background: "rgba(255,255,255,.05)",
          border: "1px solid rgba(255,255,255,.1)",
          borderRadius: "100px",
          padding: ".35rem 1rem .35rem .55rem",
          fontFamily: "var(--font-mono)",
          fontSize: "0.68rem",
          color: "rgba(255,255,255,.45)",
          letterSpacing: "0.06em",
          marginBottom: "2.2rem",
          cursor: "none",
          textDecoration: "none",
          animation: "slideUp .6s var(--ease-out) 2.2s both",
          transition: "border-color .2s",
        }}
      >
        <span
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "#10b981",
            boxShadow: "0 0 8px rgba(16,185,129,.7)",
            animation: "blink 2.5s ease infinite",
            flexShrink: 0,
          }}
        />
        Disponible para proyectos · Buenos Aires, AR
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><polyline points="9,18 15,12 9,6" /></svg>
      </a>

      {/* Headline */}
      <h1
        style={{
          fontFamily: "var(--font-serif)",
          fontWeight: 700,
          fontSize: "clamp(3.5rem, 9vw, 7.5rem)",
          lineHeight: 1.06,
          letterSpacing: "-0.03em",
          marginBottom: "0.3rem",
          animation: "slideUpBlur .8s var(--ease-out) 2.4s both",
        }}
      >
        Code that{" "}
        <em
          style={{
            fontStyle: "italic",
            fontWeight: 300,
            color: "rgba(255,255,255,.45)",
          }}
        >
          feels
        </em>{" "}
        designed.
      </h1>

      <p
        style={{
          fontFamily: "var(--font-serif)",
          fontStyle: "italic",
          fontWeight: 300,
          fontSize: "clamp(1.1rem, 3vw, 1.8rem)",
          color: "rgba(255,255,255,.4)",
          marginBottom: "2.8rem",
          animation: "slideUpBlur .8s var(--ease-out) 2.6s both",
        }}
      >
        Engineering that actually ships.
      </p>

      {/* Intro + typewriter */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.85rem",
          justifyContent: "center",
          fontFamily: "var(--font-sans)",
          fontSize: "0.88rem",
          color: "rgba(255,255,255,.5)",
          marginBottom: "3rem",
          animation: "slideUp .6s var(--ease-out) 2.8s both",
          flexWrap: "wrap",
        }}
      >
        {/* Avatar initials */}
        <span
          style={{
            width: "38px",
            height: "38px",
            borderRadius: "50%",
            background: "linear-gradient(135deg,#8b5cf6,#06b6d4)",
            border: "1.5px solid rgba(255,255,255,.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-serif)",
            fontWeight: 600,
            fontSize: "0.78rem",
            color: "#fff",
            flexShrink: 0,
          }}
          aria-hidden
        >
          DA
        </span>
        <span>Hola, soy {siteConfig.name} —</span>
        <span
          style={{ color: "var(--text)", borderRight: "2px solid rgba(255,255,255,.5)", paddingRight: "3px" }}
        >
          {roleText}
        </span>
      </div>

      {/* CTA buttons */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          flexWrap: "wrap",
          justifyContent: "center",
          animation: "slideUp .6s var(--ease-out) 3s both",
        }}
      >
        <MagneticButton href="#work" variant="primary">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="2" y="3" width="20" height="14" rx="2" /><polyline points="8,21 12,17 16,21" /></svg>
          Ver proyectos
        </MagneticButton>

        <a
          href={`mailto:${siteConfig.email}`}
          onMouseEnter={() => set("btn")}
          onMouseLeave={reset}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.72rem",
            letterSpacing: "0.04em",
            color: "rgba(255,255,255,.4)",
            textDecoration: "none",
            cursor: "none",
            transition: "color .2s",
          }}
        >
          {siteConfig.email}
        </a>
      </div>
    </section>
  );
}
