import type { Species } from "@/data/kin";

const TONE: Record<Species, { body: string; belly: string; eye: string }> = {
  Bramble: { body: "#7BC47F", belly: "#E8F5E9", eye: "#E8A838" },
  Lumen: { body: "#C9B8F0", belly: "#F8F4FF", eye: "#7B6FD4" },
  Cinder: { body: "#F0A07A", belly: "#FFF0E6", eye: "#5C3A2A" },
  Tide: { body: "#7BC4C9", belly: "#E8F8F8", eye: "#2A6B70" },
};

export function KinPortrait({ species, className = "" }: { species: Species; className?: string }) {
  const t = TONE[species];
  return (
    <svg viewBox="0 0 200 220" className={className} aria-hidden="true">
      <rect width="200" height="220" fill="#FFF5F8" />
      <ellipse cx="100" cy="168" rx="54" ry="16" fill="#E8D0D8" opacity="0.45" />
      <ellipse cx="100" cy="128" rx="58" ry="62" fill={t.body} />
      <ellipse cx="100" cy="146" rx="34" ry="28" fill={t.belly} />
      <ellipse cx="100" cy="78" rx="46" ry="40" fill={t.body} />
      {species === "Bramble" && (
        <>
          <path d="M70 48 L78 18 L88 50" fill="#A67C52" />
          <path d="M112 50 L124 16 L132 52" fill="#A67C52" />
        </>
      )}
      {species === "Lumen" && (
        <>
          <path d="M62 70 Q40 40 70 36" stroke="#D4C4F0" strokeWidth="4" fill="none" />
          <path d="M138 70 Q160 40 130 36" stroke="#D4C4F0" strokeWidth="4" fill="none" />
        </>
      )}
      {species === "Cinder" && (
        <>
          <path d="M74 58 L68 28 L90 52" fill="#F8D4A0" />
          <path d="M126 58 L132 28 L110 52" fill="#F8D4A0" />
        </>
      )}
      {species === "Tide" && (
        <>
          <path d="M54 86 Q28 70 40 108 Q58 96 54 86" fill="#5AA8B0" />
          <path d="M146 86 Q172 70 160 108 Q142 96 146 86" fill="#5AA8B0" />
        </>
      )}
      <ellipse cx="82" cy="80" rx="12" ry="14" fill="#FFFCF8" />
      <ellipse cx="118" cy="80" rx="12" ry="14" fill="#FFFCF8" />
      <ellipse cx="84" cy="82" rx="6" ry="7" fill={t.eye} />
      <ellipse cx="120" cy="82" rx="6" ry="7" fill={t.eye} />
      <path d="M92 100 Q100 108 108 100" stroke="#5C4A5A" strokeWidth="2" fill="none" />
    </svg>
  );
}
