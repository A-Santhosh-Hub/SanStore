import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import catalogData from "@/data/catalog.json";
import type { Catalog } from "@/types/catalog";
import { getCatalogMetrics } from "@/lib/analytics";
import { AppWorkspaceClient } from "@/components/AppWorkspaceClient";

const catalog = catalogData as unknown as Catalog;

export function generateStaticParams() {
  return catalog.apps
    .filter((app) => app.status === "published")
    .map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = catalog.apps.find((item) => item.slug === slug);
  if (!app) return { title: "App Not Found" };
  return {
    title: `${app.name} — Download & Details`,
    description: app.tagline || app.summary,
  };
}

export default async function AppDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = catalog.apps.find(
    (item) => item.slug === slug && item.status === "published"
  );

  if (!app) {
    notFound();
  }

  const metrics = getCatalogMetrics(catalog.apps);
  const relatedApps = catalog.apps
    .filter(
      (item) =>
        item.status === "published" &&
        item.slug !== app.slug &&
        (item.featured || item.category === app.category)
    )
    .slice(0, 5);

  return (
    <AppWorkspaceClient
      app={app}
      relatedApps={relatedApps}
      totalPublished={metrics.publishedApps}
    />
  );
}
