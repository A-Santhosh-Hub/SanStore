export function formatFileSize(bytes: number | null | undefined): string | null {
  if (typeof bytes !== "number" || !Number.isSafeInteger(bytes) || bytes < 0) return null;
  if (bytes < 1024) return `${bytes} B`;

  const units = ["KiB", "MiB", "GiB", "TiB", "PiB"];
  const exponent = Math.min(Math.floor(Math.log2(bytes) / 10), units.length);
  const value = bytes / 1024 ** exponent;
  return `${new Intl.NumberFormat("en", { maximumFractionDigits: 1 }).format(value)} ${units[exponent - 1]}`;
}

export function getSha256(value: string | null | undefined): string | null {
  return value && /^[\da-f]{64}$/i.test(value) ? value.toLowerCase() : null;
}

export async function copySha256(value: string | null | undefined): Promise<boolean> {
  const sha256 = getSha256(value);
  if (!sha256 || typeof navigator === "undefined" || !navigator.clipboard) return false;

  try {
    await navigator.clipboard.writeText(sha256);
    return true;
  } catch {
    return false;
  }
}
