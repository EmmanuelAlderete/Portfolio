// ─────────────────────────────────────────────────────────────
// src/app/page.tsx
// Home page — Server Component.
// Renders static sections server-side; interactive sections
// are Client Components loaded dynamically.
// ─────────────────────────────────────────────────────────────

"use client";

import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/sections/ContactSection";

// Heavy/interactive sections → dynamic import (code-split)
const ProjectsSection = dynamic(
  () =>
    import("@/components/sections/ProjectsSection").then(
      (m) => m.ProjectsSection,
    ),
  { ssr: true },
);

const TechStackSection = dynamic(
  () =>
    import("@/components/sections/TechStackSection").then(
      (m) => m.TechStackSection,
    ),
  { ssr: true },
);

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <TechStackSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  );
}
