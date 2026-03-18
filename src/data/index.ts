// ─────────────────────────────────────────────────────────────
// src/data/index.ts
// Single source of truth for all portfolio content.
// Edit this file to update the site — no other file needs touching.
// ─────────────────────────────────────────────────────────────

import type {
  SiteConfig,
  NavLink,
  Project,
  TechItem,
  Experience,
} from "@/types";

// ── Site config ───────────────────────────────────────────────
export const siteConfig: SiteConfig = {
  name: "Darío Alderete",
  title: "Darío Alderete — Full Stack Developer",
  description:
    "Técnico en Programación. Construyo interfaces y sistemas que combinan precisión de ingeniería con sensibilidad de diseño.",
  email: "emmanuelalderete943@gmail.com",
  url: "https://darioalderete.dev",
  ogImage: "/og.png",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/", platform: "github" },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/",
      platform: "linkedin",
    },
    { label: "Twitter / X", href: "https://x.com/", platform: "twitter" },
    {
      label: "emmanuelalderete943@gmail.com",
      href: "mailto:emmanuelalderete943@gmail.com",
      platform: "email",
    },
  ],
};

// ── Navigation ────────────────────────────────────────────────
export const navLinks: NavLink[] = [
  { label: "Sobre mí", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Contacto", href: "#contact" },
  {
    label: "Hablemos",
    href: "mailto:emmanuelalderete943@gmail.com",
    isPill: true,
  },
];

// ── Roles (typewriter) ────────────────────────────────────────
export const roles: string[] = [
  "Full Stack Developer",
  "Next.js Engineer",
  "Laravel Architect",
  "TypeScript Enthusiast",
  "UI Craftsman",
];

// ── Projects ─────────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: "meridian",
    year: "2024",
    name: "Meridian Analytics",
    description:
      "Plataforma de analytics en tiempo real con dashboards personalizables. +2M eventos/día, latencia sub-100ms, pipeline de datos con ClickHouse y Redis.",
    tech: [
      { label: "Next.js", accent: "co" },
      { label: "TypeScript", accent: "co" },
      { label: "Supabase", accent: "co" },
      { label: "PostgreSQL", accent: "co" },
      { label: "Docker", accent: "co" },
    ],
    links: [
      { type: "github", href: "https://github.com/" },
      { type: "demo", href: "#" },
    ],
    accent: "co",
    span: "col2",
    previewGradient: "linear-gradient(135deg,#060d1f,#0a1628)",
  },
  {
    id: "forma",
    year: "2024",
    name: "Forma Builder",
    description:
      "Constructor drag-and-drop con lógica condicional avanzada. Exporta a JSON Schema o Zod automáticamente.",
    tech: [
      { label: "React", accent: "em" },
      { label: "TypeScript", accent: "em" },
      { label: "NestJS", accent: "em" },
      { label: "MySQL", accent: "em" },
    ],
    links: [
      { type: "github", href: "https://github.com/" },
      { type: "demo", href: "#" },
    ],
    accent: "em",
    previewGradient: "linear-gradient(135deg,#061209,#0a1f0e)",
  },
  {
    id: "logis",
    year: "2023",
    name: "Logis CLI",
    description:
      "CLI open-source para gestión de logs estructurados con coloreado semántico y filtros avanzados.",
    tech: [
      { label: "PHP / Laravel", accent: "am" },
      { label: "Docker", accent: "am" },
      { label: "MySQL", accent: "am" },
    ],
    links: [{ type: "github", href: "https://github.com/" }],
    accent: "am",
    previewGradient: "linear-gradient(135deg,#100a00,#1a1000)",
  },
  {
    id: "slate",
    year: "2023",
    name: "Slate CMS",
    description:
      "CMS headless minimalista con editor MDX, gestión de assets y API REST + GraphQL. Desplegable con Docker en menos de 5 minutos. En uso en 3 empresas.",
    tech: [
      { label: "NestJS", accent: "li" },
      { label: "PostgreSQL", accent: "li" },
      { label: "GraphQL", accent: "li" },
      { label: "Docker", accent: "li" },
      { label: "Next.js", accent: "li" },
    ],
    links: [
      { type: "github", href: "https://github.com/" },
      { type: "demo", href: "#" },
    ],
    accent: "li",
    span: "col3",
    featured: true,
    previewGradient: "linear-gradient(135deg,#0e0817,#16093a)",
  },
];

// ── Tech Stack ────────────────────────────────────────────────
export const techStack: TechItem[] = [
  { name: "TypeScript", accentHex: "#3178c6", icon: "TS", iconStyle: { fontSize: "14px", fontWeight: 700, color: "#3178c6", fontFamily: "monospace" } },
  { name: "JavaScript", accentHex: "#f0db4f", icon: "JS", iconStyle: { fontSize: "14px", fontWeight: 600, color: "#f0db4f", fontFamily: "monospace" } },
  { name: "PHP", accentHex: "#8892bf", icon: "PHP", iconStyle: { fontSize: "11px", fontWeight: 700, color: "#8892bf", fontFamily: "monospace" } },
  { name: "React", accentHex: "#61dafb", icon: "⚛", iconStyle: { fontSize: "20px", color: "#61dafb" } },
  { name: "Next.js", accentHex: "#ffffff", icon: "N", iconStyle: { fontSize: "16px", fontWeight: 700, color: "#fff", fontFamily: "serif" } },
  { name: "Laravel", accentHex: "#ff2d20", icon: "L", iconStyle: { fontSize: "18px", fontWeight: 700, color: "#ff2d20", fontFamily: "serif" } },
  { name: "NestJS", accentHex: "#e0234e", icon: "⬡", iconStyle: { fontSize: "18px", color: "#e0234e" } },
  { name: "Motion", accentHex: "#8b5cf6", icon: "M", iconStyle: { fontSize: "16px", fontWeight: 700, color: "#a78bfa", fontFamily: "serif" } },
  { name: "Docker", accentHex: "#2496ed", icon: "🐳", iconStyle: { fontSize: "20px" } },
  { name: "Supabase", accentHex: "#3ecf8e", icon: "S", iconStyle: { fontSize: "16px", fontWeight: 700, color: "#3ecf8e", fontFamily: "monospace" } },
  { name: "PostgreSQL", accentHex: "#336791", icon: "🐘", iconStyle: { fontSize: "18px" } },
  { name: "MySQL", accentHex: "#00758f", icon: "MY", iconStyle: { fontSize: "11px", fontWeight: 700, color: "#00758f", fontFamily: "monospace" } },
  { name: "Git", accentHex: "#f05032", icon: "🐙", iconStyle: { fontSize: "18px" } },
  { name: "Figma", accentHex: "#f24e1e", icon: "◈", iconStyle: { fontSize: "18px", color: "#f24e1e" } },
  { name: "GraphQL", accentHex: "#e10098", icon: "◆", iconStyle: { fontSize: "18px", color: "#e10098" } },
  { name: "Tailwind", accentHex: "#38bdf8", icon: "🌊", iconStyle: { fontSize: "18px" } },
];

// ── Experience ────────────────────────────────────────────────
export const experiences: Experience[] = [
  {
    id: "exp1",
    period: "2023 — Presente",
    role: "Full Stack Developer",
    company: "Freelance",
    location: "Argentina · Remoto",
    type: "Freelance",
    description:
      "Desarrollo de aplicaciones web a medida para clientes locales e internacionales. Stack principal: Next.js, Laravel, NestJS, PostgreSQL y Docker.",
  },
  {
    id: "exp2",
    period: "2022 — 2023",
    role: "Desarrollador Web Junior",
    company: "Agencia Digital",
    location: "Argentina",
    type: "Full-time",
    description:
      "Construcción de interfaces React, integración de APIs REST con Laravel y mantenimiento de bases de datos MySQL. Primer contacto con Docker y CI/CD.",
  },
  {
    id: "exp3",
    period: "2021 — 2022",
    role: "Técnico en Programación",
    company: "Proyectos Académicos",
    location: "Argentina",
    type: "Formación",
    description:
      "Titulado como Técnico en Programación. Proyectos finales en PHP, JavaScript y bases de datos relacionales.",
  },
];
