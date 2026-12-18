import React from "react";
import type { Platform } from "@/types/catalog";

const ACCENTS = [
  "#f59520", // Amber
  "#a98fc4", // Lavender
  "#34d399", // Mint
  "#7da7d9", // Steel blue
  "#d795b1", // Rose
  "#d9b04a", // Gold
];

function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i += 1) {
    h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return h;
}

function ProductGlyph({ slug }: { slug: string }) {
  switch (slug) {
    case "sanden":
      // Twin synced devices bridge (Android <-> Windows)
      return (
        <svg viewBox="0 0 40 40" className="relative z-10 h-6 w-6" fill="none">
          <rect x="6" y="10" width="12" height="20" rx="2.5" stroke="#f59520" strokeWidth="1.8" />
          <rect x="20" y="12" width="14" height="12" rx="2" stroke="#a98fc4" strokeWidth="1.8" />
          <path d="M18 19H23M23 19L21 17M23 19L21 21" stroke="#34d399" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "sanfile":
      // Folder + GPU diamond core
      return (
        <svg viewBox="0 0 40 40" className="relative z-10 h-6 w-6" fill="none">
          <path d="M6 12C6 10.9 6.9 10 8 10H15L17.5 13H32C33.1 13 34 13.9 34 15V28C34 29.1 33.1 30 32 30H8C6.9 30 6 29.1 6 28V12Z" stroke="#34d399" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="20,16 25,21 20,26 15,21" fill="#f59520" fillOpacity="0.85" />
        </svg>
      );
    case "lowspecforge":
      // Performance gauge + boost spark
      return (
        <svg viewBox="0 0 40 40" className="relative z-10 h-6 w-6" fill="none">
          <path d="M9 26A12 12 0 1 1 31 26" stroke="#7da7d9" strokeWidth="2" strokeLinecap="round" />
          <path d="M20 22L27 15" stroke="#f59520" strokeWidth="2" strokeLinecap="round" />
          <circle cx="20" cy="22" r="2.2" fill="#f59520" />
          <path d="M13 30H27" stroke="#a98fc4" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "callmind":
      // Phone wave + memory ring
      return (
        <svg viewBox="0 0 40 40" className="relative z-10 h-6 w-6" fill="none">
          <circle cx="20" cy="20" r="12" stroke="#a98fc4" strokeWidth="1.6" strokeDasharray="3 3" />
          <path d="M14.5 13.5C14.5 21 19 25.5 26.5 25.5L28 22.5L24.5 20.5L22.5 22C20.3 20.9 19.1 19.7 18 17.5L19.5 15.5L17.5 12L14.5 13.5Z" stroke="#34d399" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case "sancode-android":
      // Mobile code brackets
      return (
        <svg viewBox="0 0 40 40" className="relative z-10 h-6 w-6" fill="none">
          <rect x="10" y="6" width="20" height="28" rx="3.5" stroke="#a98fc4" strokeWidth="1.7" />
          <path d="M16.5 17L13.5 20L16.5 23M23.5 17L26.5 20L23.5 23M21 15.5L19 24.5" stroke="#f59520" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "sanserver":
      // Stacked server rack + upload arrow
      return (
        <svg viewBox="0 0 40 40" className="relative z-10 h-6 w-6" fill="none">
          <rect x="8" y="9" width="24" height="7" rx="2" stroke="#7da7d9" strokeWidth="1.7" />
          <rect x="8" y="24" width="24" height="7" rx="2" stroke="#a98fc4" strokeWidth="1.7" />
          <path d="M20 22V14M20 14L17 17M20 14L23 17" stroke="#f59520" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "html-to-apk-builder":
      // Code tag -> APK cube pipeline
      return (
        <svg viewBox="0 0 40 40" className="relative z-10 h-6 w-6" fill="none">
          <path d="M12 14L7 20L12 26" stroke="#f59520" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 20H22" stroke="#a98fc4" strokeWidth="1.6" strokeLinecap="round" />
          <polygon points="28,12 34,15.5 34,24.5 28,28 22,24.5 22,15.5" stroke="#34d399" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case "alp-connect":
      // Celestial orbit node
      return (
        <svg viewBox="0 0 40 40" className="relative z-10 h-6 w-6" fill="none">
          <ellipse cx="20" cy="20" rx="13" ry="6.5" transform="rotate(-24 20 20)" stroke="#a98fc4" strokeWidth="1.6" />
          <circle cx="20" cy="20" r="3.5" fill="#f59520" />
          <circle cx="29" cy="14" r="2" fill="#34d399" />
        </svg>
      );
    default:
      return null;
  }
}

export function AppEmblem({
  name,
  slug,
  platforms,
  size = 44,
}: {
  name: string;
  slug: string;
  platforms: Platform[];
  size?: number;
}) {
  const hash = hashSlug(slug);
  const accent = ACCENTS[hash % ACCENTS.length];
  const letters =
    name
      .replace(/[^A-Za-z0-9 ]+/g, " ")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || "")
      .join("") || name.slice(0, 2).toUpperCase();

  const customGlyph = ProductGlyph({ slug });
  const isMulti = platforms.length > 1;

  return (
    <div
      style={{ width: size, height: size }}
      className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-[var(--color-border-hover)] bg-[var(--color-bg-elevated)] font-mono text-xs font-semibold tracking-tight text-[var(--color-text-primary)] shadow-sm"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 40 40"
        className="absolute inset-0 h-full w-full opacity-35"
        fill="none"
      >
        <circle cx={hash % 2 === 0 ? 32 : 8} cy="8" r="14" fill={accent} fillOpacity="0.28" />
        {!customGlyph &&
          (isMulti ? (
            <path d="M8 28L20 21L32 28L20 35L8 28Z" stroke={accent} strokeWidth="1.2" />
          ) : (
            <rect
              x="6"
              y="6"
              width="28"
              height="28"
              rx="6"
              stroke={accent}
              strokeOpacity="0.4"
              strokeWidth="1"
            />
          ))}
      </svg>
      {customGlyph || <span className="relative z-10">{letters}</span>}
    </div>
  );
}
