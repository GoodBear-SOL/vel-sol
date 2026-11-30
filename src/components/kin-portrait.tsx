import type { Species } from "@/data/kin";

const TONE: Record<Species, { body: string; belly: string; eye: string }> = {
  Bramble: { body: "#3d6b45", belly: "#d7e2c4", eye: "#e7b15a" },
  Lumen: { body: "#c9c4dc", belly: "#f4f1ff", eye: "#6d7fd4" },
  Cinder: { body: "#c45a32", belly: "#f2d2b0", eye: "#2a140e" },
  Tide: { body: "#2f7f86", belly: "#d5f0ee", eye: "#f4fff8" },
};

export function KinPortrait({ species, className = "" }: { species: Species; className?: string }) {
  const t = TONE[species];
  return (
    <svg viewBox="0 0 200 220" className={className} aria-hidden="true">
      <rect width="200" height="220" fill="#101814" />
      <ellipse cx="100" cy="168" rx="54" ry="16" fill="#000" opacity="0.35" />
      <ellipse cx="100" cy="128" rx="58" ry="62" fill={t.body} />
      <ellipse cx="100" cy="146" rx="34" ry="28" fill={t.belly} />
      <ellipse cx="100" cy="78" rx="46" ry="40" fill={t.body} />
      {species === "Bramble" && (
        <>
          <path d="M70 48 L78 18 L88 50" fill="#6d4a2a" />
          <path d="M112 50 L124 16 L132 52" fill="#6d4a2a" />
        </>
      )}
      {species === "Lumen" && (
        <>
          <path d="M62 70 Q40 40 70 36" stroke="#b7a8e0" strokeWidth="4" fill="none" />
          <path d="M138 70 Q160 40 130 36" stroke="#b7a8e0" strokeWidth="4" fill="none" />
        </>
      )}
      {species === "Cinder" && (
        <>
          <path d="M74 58 L68 28 L90 52" fill="#f0c27a" />
          <path d="M126 58 L132 28 L110 52" fill="#f0c27a" />
        </>
      )}
      {species === "Tide" && (
        <>
          <path d="M54 86 Q28 70 40 108 Q58 96 54 86" fill="#1d5c66" />
          <path d="M146 86 Q172 70 160 108 Q142 96 146 86" fill="#1d5c66" />
        </>
      )}
      <ellipse cx="82" cy="80" rx="12" ry="14" fill="#f7f4ea" />
      <ellipse cx="118" cy="80" rx="12" ry="14" fill="#f7f4ea" />
      <ellipse cx="84" cy="82" rx="6" ry="7" fill={t.eye} />
      <ellipse cx="120" cy="82" rx="6" ry="7" fill={t.eye} />
      <path d="M92 100 Q100 108 108 100" stroke="#1a241c" strokeWidth="2" fill="none" />
    </svg>
  );
}
