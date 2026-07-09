/** Prefix a public asset path with the configured base (for GitHub Pages sub-paths). */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL;
  return (base.endsWith('/') ? base : base + '/') + path.replace(/^\//, '');
}
