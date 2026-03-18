// ─────────────────────────────────────────────────────────────
// src/components/sections/ContactSection.tsx
// Contact section — Server Component.
// ─────────────────────────────────────────────────────────────

import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealWrapper } from "@/components/ui/RevealWrapper";
import { siteConfig } from "@/data";

const PLATFORMS: Record<string, JSX.Element> = {
  github: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.74-1.33-1.74-1.08-.74.08-.73.08-.73 1.2.08 1.83 1.23 1.83 1.23 1.06 1.82 2.79 1.29 3.47.99.1-.77.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 013-.4c1.02 0 2.04.13 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.9 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0z" />
    </svg>
  ),
  linkedin: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  twitter: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.733-8.835L1.254 2.25H8.08l4.259 5.628 5.905-5.628zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  email: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
};

export function ContactSection() {
  return (
    <section id="contact" style={{ padding: "7rem 0", borderTop: "1px solid var(--border)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem" }}>
        <RevealWrapper>
          <SectionLabel number="05" label="Contacto" />
        </RevealWrapper>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "4rem",
            alignItems: "center",
          }}
        >
          {/* Left: CTA */}
          <div>
            <RevealWrapper>
              <h2
                style={{
                  fontFamily: "var(--font-serif)",
                  fontWeight: 600,
                  fontSize: "clamp(2.8rem, 6vw, 4.5rem)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.03em",
                  marginBottom: "1rem",
                }}
              >
                Let&apos;s work{" "}
                <em style={{ fontStyle: "italic", fontWeight: 300, color: "rgba(255,255,255,.4)" }}>
                  together.
                </em>
              </h2>
            </RevealWrapper>

            <RevealWrapper delay={80}>
              <p style={{ fontSize: "0.88rem", lineHeight: 1.75, color: "var(--muted)", maxWidth: "380px", marginBottom: "2rem" }}>
                Si tenés un proyecto ambicioso o querés hablar sobre oportunidades, estoy a un mensaje de distancia.
              </p>
            </RevealWrapper>

            <RevealWrapper delay={160}>
              <a
                href={`mailto:${siteConfig.email}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  background: "rgba(255,255,255,.92)",
                  color: "#080808",
                  fontWeight: 500,
                  borderRadius: "100px",
                  padding: "0.7rem 1.6rem",
                  textDecoration: "none",
                  cursor: "none",
                  transition: "box-shadow .25s",
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                {siteConfig.email}
              </a>
            </RevealWrapper>
          </div>

          {/* Right: Social links */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {siteConfig.socialLinks.map((link, i) => (
              <RevealWrapper key={link.platform} delay={i * 80}>
                <a
                  href={link.href}
                  target={link.platform !== "email" ? "_blank" : undefined}
                  rel={link.platform !== "email" ? "noopener noreferrer" : undefined}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.9rem",
                    padding: "1rem 1.25rem",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    background: "rgba(255,255,255,.02)",
                    color: "rgba(255,255,255,.45)",
                    textDecoration: "none",
                    cursor: "none",
                    transition: "border-color .25s, color .25s, background .25s, transform .25s cubic-bezier(0.34,1.56,0.64,1)",
                  }}
                  onMouseOver={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = "rgba(255,255,255,.15)";
                    el.style.color = "var(--text)";
                    el.style.background = "rgba(255,255,255,.04)";
                    el.style.transform = "translateX(4px)";
                    const arrow = el.querySelector(".s-arrow") as HTMLElement;
                    if (arrow) { arrow.style.opacity = "1"; arrow.style.transform = "none"; }
                  }}
                  onMouseOut={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = "var(--border)";
                    el.style.color = "rgba(255,255,255,.45)";
                    el.style.background = "rgba(255,255,255,.02)";
                    el.style.transform = "";
                    const arrow = el.querySelector(".s-arrow") as HTMLElement;
                    if (arrow) { arrow.style.opacity = "0"; arrow.style.transform = "translateX(-4px)"; }
                  }}
                >
                  {PLATFORMS[link.platform]}
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", letterSpacing: "0.05em" }}>
                    {link.label}
                  </span>
                  <span
                    className="s-arrow"
                    aria-hidden
                    style={{ marginLeft: "auto", opacity: 0, transform: "translateX(-4px)", transition: "opacity .2s, transform .2s" }}
                  >
                    ↗
                  </span>
                </a>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
