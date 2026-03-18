// ─────────────────────────────────────────────────────────────
// src/components/layout/Footer.tsx
// Minimal footer — Server Component (no interactivity needed).
// ─────────────────────────────────────────────────────────────

import { siteConfig } from "@/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] py-8">
      <div className="max-w-[1100px] mx-auto px-8 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-[0.65rem] tracking-[0.04em] text-white/20">
          Construido con Next.js &amp; Motion · © {year} {siteConfig.name}
        </p>
        <nav className="flex gap-8">
          {siteConfig.socialLinks.slice(0, 3).map((link) => (
            <a
              key={link.platform}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[0.65rem] tracking-[0.04em] text-white/20 transition-colors duration-200 hover:text-white/50"
              style={{ cursor: "none" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#"
            className="font-mono text-[0.65rem] tracking-[0.04em] text-white/20 transition-colors duration-200 hover:text-white/50"
            style={{ cursor: "none" }}
          >
            CV ↓
          </a>
        </nav>
      </div>
    </footer>
  );
}
