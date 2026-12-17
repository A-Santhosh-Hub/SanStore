"use client";

import React from "react";

const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 11) % 98}%`,
  size: i % 5 === 0 ? 3 : 2,
  opacity: i % 4 === 0 ? 0.55 : 0.25,
  duration: `${16 + (i % 9) * 3}s`,
  delay: `${-((i * 2.3) % 18)}s`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 5) * 8)}px`,
}));

export function AmbientField({ showParticles = true }: { showParticles?: boolean }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="san-aurora-plum absolute -top-[42vmax] right-[-28vmax] h-[82vmax] w-[82vmax] rounded-full" />
      <div className="san-aurora-amber absolute -top-[22vmax] right-[-8vmax] h-[44vmax] w-[44vmax] rounded-full" />
      <div className="san-grain absolute inset-0" />
      {showParticles &&
        PARTICLES.map((p) => (
          <span
            key={p.id}
            className="san-snow-dot"
            style={
              {
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size}px`,
                opacity: p.opacity,
                animationDuration: p.duration,
                animationDelay: p.delay,
                "--drift": p.drift,
              } as React.CSSProperties
            }
          />
        ))}
    </div>
  );
}
