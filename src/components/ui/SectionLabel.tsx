// ─────────────────────────────────────────────────────────────
// src/components/ui/SectionLabel.tsx
// Numbered section label with trailing rule. Server Component.
// ─────────────────────────────────────────────────────────────

interface SectionLabelProps {
  number: string;
  label: string;
}

export function SectionLabel({ number, label }: SectionLabelProps) {
  return (
    <div className="sec-label" aria-hidden="true">
      <span style={{ color: "rgba(255,255,255,.12)" }}>{number} —</span>
      <span>{label}</span>
    </div>
  );
}
