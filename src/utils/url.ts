/**
 * Prefix internal paths with Astro's configured BASE_URL so links and assets
 * resolve cleanly both at root `/` and under a subpath like `/hunorobilim-yayin`.
 */
export function withBase(path: string): string {
  if (!path) return import.meta.env.BASE_URL || '/';
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:') ||
    path.startsWith('#')
  ) {
    return path;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;

  return `${normalizedBase}${normalizedPath}`;
}

export function stripBase(pathname: string): string {
  const base = import.meta.env.BASE_URL || '/';
  if (base === '/') return pathname || '/';
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  if (pathname.startsWith(normalizedBase)) {
    const rest = pathname.slice(normalizedBase.length);
    return rest || '/';
  }
  return pathname || '/';
}
