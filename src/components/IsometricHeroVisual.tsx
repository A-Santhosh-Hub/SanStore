"use client";

import React, { useState } from "react";
import Link from "next/link";

interface Hotspot {
  id: string;
  label: string;
  stat: string;
  detail: string;
  href: string;
  x: number;
  y: number;
}

export function IsometricHeroVisual({
  androidCount,
  windowsCount,
  webCount,
  publishedCount,
}: {
  androidCount: number;
  windowsCount: number;
  webCount: number;
  publishedCount: number;
}) {
  const hotspots: Hotspot[] = [
    {
      id: "android",
      label: "Android APKs",
      stat: `${androidCount} native builds`,
      detail: "Rust/JNI, Jetpack Compose & Kotlin tools like SanDen, SanFile, CallMind, and SanCode.",
      href: "/explore/?platform=android",
      x: 18,
      y: 34,
    },
    {
      id: "windows",
      label: "Windows EXEs",
      stat: `${windowsCount} desktop tools`,
      detail: "LowSpecForge optimizer, SanDen Desktop hub, SanServer, and HTML-to-APK Builder.",
      href: "/explore/?platform=windows",
      x: 82,
      y: 34,
    },
    {
      id: "web",
      label: "Live Web Apps",
      stat: `${webCount} instant tools`,
      detail: "Single-file HTML utilities, portals, games, and developer apps runnable right in your browser.",
      href: "/web-apps/",
      x: 20,
      y: 74,
    },
    {
      id: "integrity",
      label: "SHA-256 Provided",
      stat: "17 release assets",
      detail: "Official GitHub Release builds include byte sizes and copyable SHA-256 integrity digests.",
      href: "/apps/sanden/",
      x: 80,
      y: 74,
    },
  ];

  const [active, setActive] = useState<string>("android");
  const current = hotspots.find((h) => h.id === active) || hotspots[0];

  return (
    <div className="mx-auto mt-10 max-w-4xl">
      <div className="relative overflow-hidden rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)]/75 p-4 sm:p-6">
        <svg
          viewBox="0 0 800 320"
          className="h-auto w-full select-none"
          role="img"
          aria-label="SanStore isometric ecosystem diagram connecting San Studio Core to Android, Windows, Web Apps, and SHA-256 Releases"
        >
          {/* Isometric grid */}
          <g stroke="var(--iso-grid)" strokeWidth="1" opacity="0.65">
            {Array.from({ length: 11 }, (_, i) => (
              <line key={`g1-${i}`} x1={80 + i * 64} y1="20" x2={20 + i * 64} y2="300" />
            ))}
            {Array.from({ length: 7 }, (_, i) => (
              <line key={`g2-${i}`} x1="40" y1={35 + i * 42} x2="760" y2={35 + i * 42} />
            ))}
          </g>

          {/* Connecting energy lines */}
          <g stroke="var(--color-border-hover)" strokeWidth="1.4" fill="none">
            <path d="M400 160 L190 95" stroke={active === "android" ? "#f59520" : undefined} strokeWidth={active === "android" ? 2.2 : 1.4} />
            <path d="M400 160 L610 95" stroke={active === "windows" ? "#f59520" : undefined} strokeWidth={active === "windows" ? 2.2 : 1.4} />
            <path d="M400 160 L190 225" stroke={active === "web" ? "#a98fc4" : undefined} strokeWidth={active === "web" ? 2.2 : 1.4} />
            <path d="M400 160 L610 225" stroke={active === "integrity" ? "#34d399" : undefined} strokeWidth={active === "integrity" ? 2.2 : 1.4} />
          </g>

          {/* Center Isometric Hub: SanStore Catalog */}
          <g transform="translate(400, 160)">
            <polygon points="0,-54 78,-14 0,26 -78,-14" fill="var(--iso-top)" stroke="var(--color-accent-secondary)" strokeWidth="1.5" />
            <polygon points="-78,-14 0,26 0,58 -78,18" fill="var(--iso-left)" stroke="var(--iso-line)" strokeWidth="1.2" />
            <polygon points="78,-14 0,26 0,58 78,18" fill="var(--iso-right)" stroke="var(--iso-line)" strokeWidth="1.2" />
            <polygon points="0,-38 38,-18 0,2 -38,-18" fill="#f59520" fillOpacity="0.22" stroke="#f59520" strokeWidth="1.3" />
            <text y="-64" textAnchor="middle" fill="var(--color-text-primary)" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
              SanStore Index ({publishedCount} published)
            </text>
          </g>

          {/* Satellite Isometric Cubes */}
          {[
            { id: "android", cx: 190, cy: 95, color: "#34d399" },
            { id: "windows", cx: 610, cy: 95, color: "#7da7d9" },
            { id: "web", cx: 190, cy: 225, color: "#a98fc4" },
            { id: "integrity", cx: 610, cy: 225, color: "#f59520" },
          ].map((node) => {
            const isSel = active === node.id;
            return (
              <g
                key={node.id}
                transform={`translate(${node.cx}, ${node.cy})`}
                onClick={() => setActive(node.id)}
                className="cursor-pointer"
              >
                <polygon
                  points="0,-24 38,-5 0,14 -38,-5"
                  fill={isSel ? node.color : "var(--iso-top)"}
                  fillOpacity={isSel ? 0.28 : 1}
                  stroke={isSel ? node.color : "var(--iso-line)"}
                  strokeWidth={isSel ? 1.8 : 1.2}
                />
                <polygon points="-38,-5 0,14 0,32 -38,13" fill="var(--iso-left)" stroke="var(--iso-line)" strokeWidth="1" />
                <polygon points="38,-5 0,14 0,32 38,13" fill="var(--iso-right)" stroke="var(--iso-line)" strokeWidth="1" />
              </g>
            );
          })}
        </svg>

        {/* Interactive pill selectors */}
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {hotspots.map((h) => {
            const isSel = active === h.id;
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => setActive(h.id)}
                onMouseEnter={() => setActive(h.id)}
                className={`rounded-lg border px-3 py-2 text-left transition-colors ${
                  isSel
                    ? "border-[var(--color-border-active)] bg-[var(--color-bg-elevated)]"
                    : "border-[var(--color-border-default)] bg-[var(--color-bg-inset)] hover:border-[var(--color-border-hover)]"
                }`}
              >
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--color-accent-primary)]">
                  {h.stat}
                </div>
                <div className="mt-0.5 text-sm font-medium text-[var(--color-text-primary)]">
                  {h.label}
                </div>
              </button>
            );
          })}
        </div>

        {/* Live active explanation bar */}
        <div className="mt-3 flex flex-col items-start justify-between gap-2 rounded-lg border border-[var(--color-border-default)] bg-[var(--color-bg-inset)] px-4 py-3 sm:flex-row sm:items-center">
          <p className="text-sm text-[var(--color-text-secondary)]">
            <span className="font-medium text-[var(--color-text-primary)]">{current.label}:</span>{" "}
            {current.detail}
          </p>
          <Link
            href={current.href}
            className="shrink-0 font-mono text-xs font-medium text-[var(--color-accent-primary)] hover:underline"
          >
            Open view →
          </Link>
        </div>
      </div>
    </div>
  );
}
