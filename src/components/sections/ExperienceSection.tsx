"use client";

// ─────────────────────────────────────────────────────────────
// src/components/sections/ExperienceSection.tsx
// Vertical timeline that draws its spine as the user scrolls.
// Each dot illuminates when in view.
// ─────────────────────────────────────────────────────────────

import { useEffect, useRef, useState } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { experiences } from "@/data";

export function ExperienceSection() {
  const tlRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const [litItems, setLitItems] = useState<Set<string>>(new Set());

  useEffect(() => {
    const onScroll = () => {
      const tl = tlRef.current;
      const fill = fillRef.current;
      if (!tl || !fill) return;

      const rect = tl.getBoundingClientRect();
      const wh = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (wh * 0.65 - rect.top) / rect.height));
      fill.style.height = `${progress * 100}%`;

      // Light up dots
      const newLit = new Set<string>();
      document.querySelectorAll<HTMLElement>("[data-tl-id]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < wh * 0.7) newLit.add(el.dataset.tlId!);
      });
      setLitItems(newLit);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="exp" style={{ padding: "7rem 0", borderTop: "1px solid var(--border)" }}>
      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "0 2rem" }}>
        <RevealWrapper>
          <SectionLabel number="04" label="Experiencia" />
        </RevealWrapper>

        <div
          ref={tlRef}
          style={{ position: "relative", paddingLeft: "2rem" }}
        >
          {/* Spine */}
          <div
            aria-hidden
            style={{
              position: "absolute", left: "5px", top: "6px", bottom: "6px",
              width: "1px", background: "var(--border)",
            }}
          />
          {/* Animated fill */}
          <div
            ref={fillRef}
            aria-hidden
            style={{
              position: "absolute", left: "5px", top: "6px",
              width: "1px", height: "0%",
              background: "rgba(255,255,255,.25)",
              transition: "height .08s linear",
            }}
          />

          {experiences.map((exp, i) => (
            <RevealWrapper key={exp.id} delay={i * 100}>
              <div
                data-tl-id={exp.id}
                style={{ position: "relative", paddingBottom: i < experiences.length - 1 ? "2.5rem" : 0 }}
              >
                {/* Dot */}
                <div
                  aria-hidden
                  style={{
                    position: "absolute", left: "-2rem", top: "5px",
                    width: "11px", height: "11px", borderRadius: "50%",
                    background: "var(--bg)",
                    border: `1px solid ${litItems.has(exp.id) ? "rgba(255,255,255,.5)" : "rgba(255,255,255,.15)"}`,
                    boxShadow: litItems.has(exp.id) ? "0 0 12px rgba(255,255,255,.2)" : "none",
                    transition: "border-color .3s, box-shadow .3s",
                  }}
                />

                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.63rem", color: "rgba(255,255,255,.2)", letterSpacing: "0.05em", marginBottom: "0.4rem" }}>
                  {exp.period}
                </p>
                <h3 style={{ fontSize: "0.9rem", fontWeight: 500, color: "var(--text)", marginBottom: "0.1rem" }}>
                  {exp.role}
                </h3>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "rgba(255,255,255,.25)", marginBottom: "0.55rem" }}>
                  {exp.company} · {exp.location} · {exp.type}
                </p>
                <p style={{ fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.65 }}>
                  {exp.description}
                </p>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
