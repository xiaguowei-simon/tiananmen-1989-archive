export interface ParsedRoute {
  path: string; // e.g. '/person/wang-dan'
  segments: string[]; // ['person', 'wang-dan']
  params: URLSearchParams;
}

export function parseHashRoute(hash: string): ParsedRoute {
  const cleaned = hash.startsWith('#') ? hash.slice(1) : hash;
  const [rawPath, rawQuery = ''] = cleaned.split('?');
  const normalized = rawPath && rawPath.startsWith('/') ? rawPath : `/${rawPath || ''}`;
  const path = normalized.length > 1 && normalized.endsWith('/') ? normalized.slice(0, -1) : normalized;
  const segments = path.split('/').filter(Boolean);
  return {
    path: path || '/',
    segments,
    params: new URLSearchParams(rawQuery),
  };
}

export function navigateTo(route: string): void {
  const target = route.startsWith('#') ? route : `#${route.startsWith('/') ? route : `/${route}`}`;
  if (window.location.hash !== target) {
    window.location.hash = target;
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}
