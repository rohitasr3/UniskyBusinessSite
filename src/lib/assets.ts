/**
 * Resolves static asset URLs from `public/` safely across both root domains
 * and GitHub Pages project subpaths (`NEXT_PUBLIC_BASE_PATH`, e.g. `/repo-name`).
 */
export function assetUrl(path: string): string {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("data:")) {
    return path;
  }
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalizedPath}`;
}
