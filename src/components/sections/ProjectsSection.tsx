"use client";

// ─────────────────────────────────────────────────────────────
// src/components/sections/ProjectsSection.tsx
// Asymmetric bento grid with:
//   • 3D tilt (mouse tracking per card)
//   • Accent border on hover
//   • Staggered reveal
//   • Link overlay fade-in
// ─────────────────────────────────────────────────────────────

import { useRef, useCallback } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { TechPill } from "@/components/ui/TechPill";
import { useCursorContext } from "@/components/layout/RootShell";
import { accentMap } from "@/lib/utils";
import { projects } from "@/data";
import type { Project } from "@/types";

// ── Icon helpers ──────────────────────────────────────────────
function GitHubIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.74-1.33-1.74-1.08-.74.08-.73.08-.73 1.2.08 1.83 1.23 1.83 1.23 1.06 1.82 2.79 1.29 3.47.99.1-.77.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 013-.4c1.02 0 2.04.13 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.9 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0z" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
      <polyline points="15,3 21,3 21,9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

// ── Single project card ───────────────────────────────────────
function ProjectCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { set, reset } = useCursorContext();
  const accentHex = accentMap[project.accent].hex;

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 5;
      const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 4;
      el.style.transform = `perspective(900px) rotateY(${dx}deg) rotateX(${-dy}deg) translateY(-4px)`;
    },
    []
  );

  const onMouseLeave = useCallback(() => {
    if (cardRef.current) cardRef.current.style.transform = "";
    reset();
  }, [reset]);

  return (
    <RevealWrapper delay={delay}>
      <div
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseEnter={() => set("project")}
        onMouseLeave={onMouseLeave}
        style={{
          background: "var(--surface)",
          border: `1px solid var(--border)`,
          borderRadius: "16px",
          overflow: "hidden",
          position: "relative",
          cursor: "none",
          transformStyle: "preserve-3d",
          transition: `border-color .3s, box-shadow .3s`,
          height: "100%",
        }}
        onFocus={() => set("project")}
        // Hover styles via JS for the accent border
        onMouseOver={(e) => {
          const el = e.currentTarget;
          el.style.borderColor = `${accentHex}4d`; // 30% opacity
          el.style.boxShadow = `0 20px 60px ${accentHex}14`;
        }}
        onMouseOut={(e) => {
          const el = e.currentTarget;
          el.style.borderColor = "var(--border)";
          el.style.boxShadow = "none";
        }}
      >
        {/* Glass sheen */}
        <div
          aria-hidden
          style={{
            position: "absolute", inset: 0, borderRadius: "16px",
            background: "linear-gradient(135deg,rgba(255,255,255,.04),transparent 50%)",
            pointerEvents: "none", zIndex: 1,
          }}
        />

        {/* Link overlay (top-right) */}
        <div
          className="card-links"
          style={{
            position: "absolute", top: "1rem", right: "1rem", zIndex: 10,
            display: "flex", gap: "0.4rem",
            opacity: 0, transform: "translateY(-4px)",
            transition: "opacity .25s, transform .25s",
          }}
        >
          {project.links.map((l) => (
            <a
              key={l.type}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              title={l.type === "github" ? "GitHub" : "Demo"}
              onMouseEnter={() => set("btn")}
              onMouseLeave={() => set("project")}
              style={{
                width: "30px", height: "30px", borderRadius: "8px",
                background: "rgba(0,0,0,.6)", backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,.12)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "rgba(255,255,255,.6)", textDecoration: "none", cursor: "none",
                transition: "color .15s, background .15s",
              }}
            >
              {l.type === "github" ? <GitHubIcon /> : <ExternalIcon />}
            </a>
          ))}
        </div>

        <style>{`.card-links { opacity: 0; } div:hover > .card-links { opacity: 1; transform: none; }`}</style>

        {/* Card body */}
        <div style={{ padding: "1.75rem", display: "flex", flexDirection: "column", gap: "0", position: "relative", zIndex: 2, height: "100%" }}>
          {/* Preview pane */}
          <div
            style={{
              height: "160px", borderRadius: "10px",
              marginBottom: "1.25rem", overflow: "hidden", position: "relative",
              background: "var(--bg2)",
            }}
          >
            <div
              style={{
                position: "absolute", inset: 0,
                background: project.previewGradient,
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "transform .5s cubic-bezier(0.16,1,0.3,1)",
              }}
              className="proj-inner"
            >
              {/* Minimal abstract SVG mockup per project */}
              <ProjectMockup id={project.id} accent={accentHex} />
            </div>
          </div>

          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", color: "rgba(255,255,255,.18)", letterSpacing: "0.08em", marginBottom: "0.5rem" }}>
            {project.year}{project.featured ? " · Featured" : ""}
          </p>
          <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: 600, fontSize: project.span === "col3" ? "1.6rem" : "1.2rem", lineHeight: 1.15, color: "var(--text)", marginBottom: "0.5rem", transition: "color .25s" }}>
            {project.name}
          </h3>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.65, marginBottom: "1rem", flex: 1, maxWidth: project.span === "col3" ? "480px" : undefined }}>
            {project.description}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
            {project.tech.map((t) => (
              <TechPill key={t.label} label={t.label} accent={t.accent} />
            ))}
          </div>
        </div>
      </div>
    </RevealWrapper>
  );
}

// ── Inline SVG mockups per project ───────────────────────────
function ProjectMockup({ id, accent }: { id: string; accent: string }) {
  if (id === "meridian") return (
    <svg width="420" height="150" viewBox="0 0 420 150" fill="none" style={{ opacity: 0.9 }}>
      <rect x="20" y="16" width="100" height="12" rx="3" fill={accent} opacity=".7" />
      <rect x="20" y="36" width="380" height="1" fill="#fff" opacity=".05" />
      {[20, 100, 180].map((x, i) => (
        <g key={x}>
          <rect x={x} y="48" width="70" height="70" rx="8" fill={`${accent}14`} stroke={`${accent}26`} strokeWidth=".5" />
          <text x={x + 35} y="88" textAnchor="middle" fill={accent} fontSize="9" fontFamily="monospace" opacity=".8">
            {["2.4M", "98ms", "99.9%"][i]}
          </text>
        </g>
      ))}
      <rect x="270" y="48" width="130" height="70" rx="8" fill="rgba(10,16,40,.8)" stroke={`${accent}1a`} strokeWidth=".5" />
      <polyline points="280,108 295,90 310,97 325,80 340,85 355,68 370,72 385,58" stroke={accent} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="385" cy="58" r="3" fill={accent} />
    </svg>
  );

  if (id === "forma") return (
    <svg width="180" height="150" viewBox="0 0 180 150" fill="none" style={{ opacity: 0.85 }}>
      <rect x="15" y="15" width="150" height="22" rx="5" fill={`${accent}12`} stroke={`${accent}33`} strokeWidth=".5" />
      <text x="90" y="30" textAnchor="middle" fill={`${accent}99`} fontSize="8" fontFamily="monospace">Formulario de contacto</text>
      {[45, 68, 91].map((y) => (
        <rect key={y} x="15" y={y} width="150" height="16" rx="4" fill={`${accent}0a`} stroke={`${accent}1f`} strokeWidth=".5" />
      ))}
      <rect x="40" y="115" width="100" height="14" rx="4" fill={`${accent}59`} />
      <text x="90" y="125" textAnchor="middle" fill={`${accent}e6`} fontSize="7" fontFamily="monospace">Enviar</text>
    </svg>
  );

  if (id === "logis") return (
    <svg width="200" height="150" viewBox="0 0 200 150" fill="none" style={{ opacity: 0.85 }}>
      <rect x="15" y="15" width="170" height="16" rx="3" fill="#111" />
      {[19, 34, 49].map((x, i) => (
        <rect key={x} x={x} y="19" width="12" height="8" rx="1" fill={["#ef4444","#f59e0b","#22c55e"][i]} opacity=".6" />
      ))}
      <rect x="15" y="36" width="170" height="100" rx="3" fill="#070707" stroke="#1a1a1a" strokeWidth=".5" />
      <text x="20" y="54" fill={accent} fontSize="7" fontFamily="monospace" opacity=".8">$ logis tail --svc api</text>
      <text x="20" y="68" fill="#555" fontSize="6.5" fontFamily="monospace">→ filtering...</text>
      <text x="20" y="82" fill="#4ade80" fontSize="6.5" fontFamily="monospace">[INFO] 200 GET /users 42ms</text>
      <text x="20" y="94" fill="#f59e0b" fontSize="6.5" fontFamily="monospace">[WARN] rate-limit 90%</text>
      <text x="20" y="106" fill="#f87171" fontSize="6.5" fontFamily="monospace">[ERR] timeout /export</text>
    </svg>
  );

  return (
    <svg width="260" height="140" viewBox="0 0 260 140" fill="none" style={{ opacity: 0.85 }}>
      <rect x="16" y="14" width="228" height="14" rx="3" fill={`${accent}14`} stroke={`${accent}26`} strokeWidth=".5" />
      <rect x="16" y="36" width="40" height="90" rx="4" fill={`${accent}0a`} stroke={`${accent}14`} strokeWidth=".5" />
      <rect x="64" y="36" width="180" height="90" rx="4" fill={`${accent}07`} stroke={`${accent}14`} strokeWidth=".5" />
      {["Posts","Media","Pages"].map((t, i) => (
        <text key={t} x="36" y={52 + i * 13} textAnchor="middle" fill={`${accent}80`} fontSize="7" fontFamily="monospace">{t}</text>
      ))}
      <rect x="72" y="44" width="164" height="10" rx="2" fill={`${accent}1f`} />
      {[60,74,88].map((y) => (
        <rect key={y} x="72" y={y} width={[120,140,100][Math.floor((y-60)/14)]} height="8" rx="2" fill="rgba(255,255,255,.04)" />
      ))}
    </svg>
  );
}

// ── Section ───────────────────────────────────────────────────
export function ProjectsSection() {
  const [p1, p2, p3, p4] = projects;

  return (
    <section id="work" style={{ padding: "7rem 0", borderTop: "1px solid var(--border)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem" }}>
        <RevealWrapper>
          <SectionLabel number="02" label="Proyectos" />
        </RevealWrapper>

        {/* Row 1: wide (2/3) + narrow (1/3) */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "10px", marginBottom: "10px" }}>
          <ProjectCard project={p1} delay={0} />
          <ProjectCard project={p2} delay={80} />
        </div>

        {/* Row 2: narrow (1/3) + narrow (1/3) + featured wide (fills remaining) */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px" }}>
          <ProjectCard project={p3} delay={160} />
          {/* Featured card spans 2 cols */}
          <div style={{ gridColumn: "2 / 4" }}>
            <ProjectCard project={p4} delay={240} />
          </div>
        </div>
      </div>

      <style>{`
        .proj-inner:hover { transform: scale(1.04); }
        @media (max-width: 768px) {
          #work .bento-row-1,
          #work .bento-row-2 {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
