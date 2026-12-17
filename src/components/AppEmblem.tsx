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
  const letters = name
    .replace(/[^A-Za-z0-9 ]+/g, " ")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("") || name.slice(0, 2).toUpperCase();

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
        {isMulti ? (
          <path
            d="M8 28L20 21L32 28L20 35L8 28Z"
            stroke={accent}
            strokeWidth="1.2"
          />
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
        )}
      </svg>
      <span className="relative z-10">{letters}</span>
    </div>
  );
}
