"use client";

// ─────────────────────────────────────────────────────────────
// src/components/sections/TechStackSection.tsx
// Tech grid with:
//   • Breathing animation
//   • Accent glow on hover
//   • Canvas particle burst on mouseenter
// ─────────────────────────────────────────────────────────────

import { useEffect, useRef, useCallback } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { useCursorContext } from "@/components/layout/RootShell";
import { techStack } from "@/data";
import type { TechItem } from "@/types";

// ── Particle system ───────────────────────────────────────────
interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  life: number; size: number;
  color: string;
}

function useParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.current = particles.current.filter((p) => p.life > 0);
      for (const p of particles.current) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        const alpha = Math.round(p.life * 220).toString(16).padStart(2, "0");
        ctx.fillStyle = p.color + alpha;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.life -= 0.028;
        p.size *= 0.97;
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const spawn = useCallback((x: number, y: number, color: string) => {
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
      const speed = 1.2 + Math.random() * 2;
      particles.current.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1,
        life: 1,
        color,
        size: 2 + Math.random() * 2,
      });
    }
  }, []);

  return { canvasRef, spawn };
}

// ── Single tech item ──────────────────────────────────────────
function TechItemCard({
  item,
  delay,
  onHover,
}: {
  item: TechItem;
  delay: number;
  onHover: (x: number, y: number, color: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { set, reset } = useCursorContext();

  const handleEnter = useCallback(() => {
    set("btn");
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    onHover(r.left + r.width / 2, r.top + r.height / 2, item.accentHex);
  }, [item.accentHex, onHover, set]);

  return (
    <RevealWrapper delay={delay}>
      <div
        ref={ref}
        onMouseEnter={handleEnter}
        onMouseLeave={reset}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.55rem",
          padding: "1rem 0.5rem",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          background: "rgba(255,255,255,.02)",
          cursor: "none",
          transition: "border-color .25s, background .25s, transform .3s cubic-bezier(0.34,1.56,0.64,1)",
          animation: `breathe 4s ease-in-out ${delay % 2000}ms infinite`,
          position: "relative",
          overflow: "hidden",
        }}
        onMouseOver={(e) => {
          const el = e.currentTarget;
          el.style.borderColor = `${item.accentHex}33`;
          el.style.background = "rgba(255,255,255,.04)";
          el.style.transform = "translateY(-3px)";
          const glow = el.querySelector(".tech-glow") as HTMLElement;
          if (glow) glow.style.opacity = "1";
        }}
        onMouseOut={(e) => {
          const el = e.currentTarget;
          el.style.borderColor = "var(--border)";
          el.style.background = "rgba(255,255,255,.02)";
          el.style.transform = "";
          const glow = el.querySelector(".tech-glow") as HTMLElement;
          if (glow) glow.style.opacity = "0";
        }}
      >
        {/* Accent glow */}
        <span
          className="tech-glow"
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at 50% 0%, ${item.accentHex}0f, transparent 70%)`,
            opacity: 0,
            transition: "opacity .3s",
            pointerEvents: "none",
          }}
        />
        <span
          style={{
            width: "32px", height: "32px",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "22px",
            transition: "transform .3s cubic-bezier(0.34,1.56,0.64,1)",
            ...item.iconStyle,
          }}
        >
          {item.icon}
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "rgba(255,255,255,.3)", letterSpacing: "0.04em" }}>
          {item.name}
        </span>
      </div>
    </RevealWrapper>
  );
}

// ── Section ───────────────────────────────────────────────────
export function TechStackSection() {
  const { canvasRef, spawn } = useParticleCanvas();

  return (
    <section id="stack" style={{ padding: "7rem 0", borderTop: "1px solid var(--border)" }}>
      {/* Particle canvas — positioned fixed over everything */}
      <canvas
        ref={canvasRef}
        aria-hidden
        style={{ position: "fixed", inset: 0, zIndex: 9500, pointerEvents: "none" }}
      />

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem" }}>
        <RevealWrapper>
          <SectionLabel number="03" label="Tech Stack" />
        </RevealWrapper>

        {/* Large ghost heading */}
        <RevealWrapper delay={80}>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 600,
              fontSize: "clamp(3.5rem, 8vw, 6rem)",
              letterSpacing: "-0.04em",
              textAlign: "center",
              color: "rgba(255,255,255,.06)",
              marginBottom: "3.5rem",
              textTransform: "uppercase",
              lineHeight: 1,
            }}
          >
            Tech Stack
          </h2>
        </RevealWrapper>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(88px, 1fr))",
            gap: "8px",
          }}
        >
          {techStack.map((item, i) => (
            <TechItemCard
              key={item.name}
              item={item}
              delay={i * 40}
              onHover={spawn}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
