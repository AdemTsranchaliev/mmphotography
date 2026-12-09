/** Prefix public asset paths when NEXT_PUBLIC_BASE_PATH is set. */
export function asset(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

  if (!path || path.startsWith("http") || path.startsWith("data:")) return path;
  if (base && (path === base || path.startsWith(`${base}/`))) return path;
  if (path.startsWith("/")) return `${base}${path}`;
  return `${base}/${path}`;
}
