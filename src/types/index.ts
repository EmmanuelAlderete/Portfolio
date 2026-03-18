// ─────────────────────────────────────────────────────────────
// src/types/index.ts
// Central barrel for all shared domain types
// ─────────────────────────────────────────────────────────────

// ── Accent palette keys ───────────────────────────────────────
export type AccentKey = "em" | "co" | "am" | "ro" | "li";

// ── Navigation ───────────────────────────────────────────────
export interface NavLink {
  label: string;
  href: string;
  isPill?: boolean;
}

// ── Projects ─────────────────────────────────────────────────
export interface TechPill {
  label: string;
  accent: AccentKey;
}

export interface ProjectLink {
  type: "github" | "demo";
  href: string;
}

export interface Project {
  id: string;
  year: string;
  name: string;
  description: string;
  tech: TechPill[];
  links: ProjectLink[];
  accent: AccentKey;
  featured?: boolean;
  span?: "col2" | "col3";
  /** Background gradient string for the preview pane */
  previewGradient: string;
}

// ── Tech Stack ────────────────────────────────────────────────
export interface TechItem {
  name: string;
  /** Tailwind-compatible accent color string used for particles */
  accentHex: string;
  /** Emoji or short string rendered as the visual icon */
  icon: string;
  /** Optional: override icon font-size / color inline style */
  iconStyle?: React.CSSProperties;
}

// ── Experience ────────────────────────────────────────────────
export interface Experience {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  description: string;
}

// ── Social links ─────────────────────────────────────────────
export interface SocialLink {
  label: string;
  href: string;
  platform: "github" | "linkedin" | "twitter" | "email";
}

// ── Site metadata (used in layout / SEO) ─────────────────────
export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  email: string;
  url: string;
  ogImage: string;
  socialLinks: SocialLink[];
}
