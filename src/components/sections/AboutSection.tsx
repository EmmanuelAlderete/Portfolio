// ─────────────────────────────────────────────────────────────
// src/components/sections/AboutSection.tsx
// Info bento grid — Server Component (no interactivity).
// ─────────────────────────────────────────────────────────────

import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { TechPill } from "@/components/ui/TechPill";
import { siteConfig } from "@/data";

const GLASS =
  "background: var(--surface); border: 1px solid var(--border); border-radius: 16px; position: relative; overflow: hidden;";

export function AboutSection() {
  return (
    <section id="about" style={{ padding: "7rem 0", borderTop: "1px solid var(--border)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem" }}>
        <RevealWrapper>
          <SectionLabel number="01" label="Sobre mí" />
        </RevealWrapper>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "10px",
          }}
        >
          {/* Collaboration card */}
          <RevealWrapper delay={0}>
            <div style={{ padding: "2rem", borderRadius: "16px", background: "var(--surface)", border: "1px solid var(--border)" }}>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,.2)", marginBottom: "0.8rem" }}>
                Colaboración
              </p>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "1rem" }}>
                {["DA", "CL", "TM"].map((init, i) => (
                  <div
                    key={init}
                    style={{
                      width: "48px", height: "48px", borderRadius: "50%",
                      background: "var(--bg2)",
                      border: `2px solid ${i === 0 ? "rgba(16,185,129,.5)" : "rgba(255,255,255,.1)"}`,
                      boxShadow: i === 0 ? "0 0 16px rgba(16,185,129,.2)" : "none",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "rgba(255,255,255,.4)",
                      marginLeft: i > 0 ? "-10px" : "0",
                      zIndex: 3 - i,
                      position: "relative",
                    }}
                  >
                    {init}
                  </div>
                ))}
              </div>
              <p style={{ textAlign: "center", fontSize: "0.8rem", color: "rgba(255,255,255,.4)" }}>
                Comunicación abierta, async updates, cero sorpresas
              </p>
            </div>
          </RevealWrapper>

          {/* Timezone card */}
          <RevealWrapper delay={80}>
            <div style={{ padding: "2rem", borderRadius: "16px", background: "var(--surface)", border: "1px solid var(--border)" }}>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,.2)", marginBottom: "0.8rem" }}>
                Zona horaria
              </p>
              <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
                {["🇦🇷 Buenos Aires", "🇺🇸 US async", "🇪🇺 EU async"].map((z) => (
                  <TechPill key={z} label={z} />
                ))}
              </div>
              <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,.4)" }}>
                Disponible globalmente
              </p>
            </div>
          </RevealWrapper>

          {/* Headline card — full width */}
          <RevealWrapper delay={160} className="col-span-full" as="div">
            <div style={{ padding: "2rem", borderRadius: "16px", background: "var(--surface)", border: "1px solid var(--border)", gridColumn: "1 / -1" }}>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,.2)", marginBottom: "0.8rem" }}>
                Propuesta de valor
              </p>
              <p style={{ fontFamily: "var(--font-serif)", fontWeight: 300, fontSize: "clamp(1.3rem, 2.5vw, 1.7rem)", lineHeight: 1.4 }}>
                Construyo interfaces y sistemas que combinan{" "}
                <strong style={{ fontWeight: 600 }}>precisión de ingeniería</strong> con{" "}
                <em style={{ fontStyle: "italic", color: "rgba(255,255,255,.55)" }}>sensibilidad de diseño</em>.
                Técnico en Programación con foco en rendimiento, escalabilidad y experiencia de usuario.
              </p>
            </div>
          </RevealWrapper>

          {/* Status */}
          <RevealWrapper delay={240}>
            <div style={{ padding: "2rem", borderRadius: "16px", background: "var(--surface)", border: "1px solid var(--border)" }}>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,.2)", marginBottom: "0.8rem" }}>
                Estado actual
              </p>
              <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,.6)", lineHeight: 1.6 }}>
                <strong style={{ color: "var(--text)", fontWeight: 500 }}>Freelance Full Stack</strong>
                <br />Actualmente shipeando proyectos web a medida.
              </p>
            </div>
          </RevealWrapper>

          {/* Specialties */}
          <RevealWrapper delay={320}>
            <div style={{ padding: "2rem", borderRadius: "16px", background: "var(--surface)", border: "1px solid var(--border)" }}>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,.2)", marginBottom: "0.8rem" }}>
                Especialidades
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                <TechPill label="React / Next.js" accent="co" />
                <TechPill label="Laravel / PHP" accent="ro" />
                <TechPill label="NestJS" accent="em" />
                <TechPill label="TypeScript" accent="li" />
                <TechPill label="Supabase / PostgreSQL" accent="am" />
              </div>
            </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}
