"use client";

import React, { useState } from "react";
import { AmbientField } from "./AmbientField";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function MarketingShell({
  children,
  totalPublished = 42,
}: {
  children: React.ReactNode;
  totalPublished?: number;
}) {
  const [particlesOn, setParticlesOn] = useState(true);

  return (
    <div className="dark marketing-night relative min-h-screen overflow-x-clip bg-[var(--color-bg-root)] text-[var(--color-text-primary)]">
      <AmbientField showParticles={particlesOn} />
      <SiteHeader
        mode="marketing"
        particlesOn={particlesOn}
        onToggleParticles={() => setParticlesOn((prev) => !prev)}
        totalPublished={totalPublished}
      />
      <main className="relative z-10">{children}</main>
      <SiteFooter />
    </div>
  );
}
