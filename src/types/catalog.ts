// Mirrors schema/catalog.schema.json (schema_version 1). Owner: Claude Code.
export type Platform = "android" | "windows" | "web" | "source";
export type AppStatus = "published" | "review" | "source" | "hidden";
export type AppKind = "app" | "web" | "tool" | "source";

export interface Download {
  platform: Platform;
  label: string;
  url: string;
  type: "apk" | "exe" | "zip" | "html" | "pdf" | "doc";
  size_bytes?: number | null;
  sha256?: string | null;
  canonical: boolean;
  source: "github-release" | "repo-file" | "raw-html";
  download_count?: number | null;
  signature?: "signed" | "unsigned" | "unknown";
}
export interface ReleaseInfo { version: string; published_at: string; url: string; prerelease?: boolean }
export interface App {
  id: string; slug: string; name: string;
  tagline?: string | null; summary: string;
  kind: AppKind; status: AppStatus; featured: boolean;
  category: string; tags?: string[]; version?: string | null;
  platforms: Platform[];
  repo: { name: string; url: string; stars?: number; pushed_at?: string | null; language?: string | null };
  links?: { live?: string | null; homepage?: string | null; docs?: string | null };
  media?: { icon?: string | null; screenshots?: string[] };
  releases?: ReleaseInfo[];
  downloads: Download[];
}
export interface Catalog {
  schema_version: 1; generated_at: string;
  totals: { apps: number; published: number; downloads: number; by_platform: Record<string, number> };
  categories: string[]; apps: App[];
}
