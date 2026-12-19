/**
 * Resolves public asset paths cleanly under both local root (`/`) and
 * GitHub Pages repository subpaths (`/<repo-name>/`) via Vite's BASE_URL.
 */
export function withBase(assetPath: string): string {
  if (!assetPath) return assetPath;
  if (
    assetPath.startsWith('http://') ||
    assetPath.startsWith('https://') ||
    assetPath.startsWith('data:')
  ) {
    return assetPath;
  }

  const base =
    (typeof import.meta !== 'undefined' &&
      (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL) ||
    '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const trimmedPath = assetPath.startsWith('/') ? assetPath.slice(1) : assetPath;
  return `${normalizedBase}${trimmedPath}`;
}
