"use client";

// ─────────────────────────────────────────────────────────────
// src/components/layout/Header.tsx
// Fixed navigation bar with scroll-based glass effect.
// ─────────────────────────────────────────────────────────────

import { useEffect, useState } from "react";
import Link from "next/link";
import { navLinks } from "@/data";
import { useCursorContext } from "./RootShell";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { set, reset } = useCursorContext();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-[500] flex items-center justify-between px-10 transition-all duration-500",
        scrolled
          ? "bg-[rgba(5,5,5,0.78)] backdrop-blur-xl border-b border-[var(--border)]"
          : "bg-transparent border-b border-transparent"
      )}
      style={{ height: "64px" }}
    >
      {/* Logo */}
      <Link
        href="/"
        onMouseEnter={() => set("btn")}
        onMouseLeave={reset}
        className="font-serif font-semibold text-[1.05rem] tracking-widest text-[var(--text)] transition-opacity hover:opacity-70"
        style={{ cursor: "none" }}
      >
        DA
      </Link>

      {/* Nav links */}
      <nav className="flex items-center gap-8">
        {navLinks.map((link) =>
          link.isPill ? (
            <a
              key={link.label}
              href={link.href}
              onMouseEnter={() => set("btn")}
              onMouseLeave={reset}
              className="font-mono text-[0.72rem] tracking-widest uppercase text-[var(--text)] bg-white/[0.08] border border-white/[0.12] rounded-full px-4 py-2 transition-all hover:bg-white/[0.14] hover:border-white/[0.22]"
              style={{ cursor: "none" }}
            >
              {link.label}
            </a>
          ) : (
            <NavItem key={link.label} link={link} />
          )
        )}
      </nav>
    </header>
  );
}

// ── Single nav link with center-out underline ─────────────────
function NavItem({ link }: { link: (typeof navLinks)[0] }) {
  const { set, reset } = useCursorContext();

  return (
    <a
      href={link.href}
      onMouseEnter={() => set("btn")}
      onMouseLeave={reset}
      className="relative font-mono text-[0.75rem] tracking-[0.08em] uppercase text-[var(--muted)] transition-colors duration-200 hover:text-[var(--text)] hidden sm:block"
      style={{ cursor: "none" }}
    >
      {link.label}
      {/* Center-out underline */}
      <span
        className="absolute bottom-[-3px] left-1/2 right-1/2 h-px bg-[var(--text)] transition-all duration-300"
        style={{ transitionTimingFunction: "var(--ease-out)" }}
        aria-hidden
      />
      <style>{`
        a:hover span { left: 0; right: 0; }
      `}</style>
    </a>
  );
}
