/**
 * `import.meta.env.BASE_URL` reflects the configured `base` (e.g. `/ilir-gartenservice`)
 * and is NOT guaranteed to carry a trailing slash. Concatenating a route segment onto
 * the raw value therefore collapses into `/ilir-gartenserviceimpressum`. Normalize once
 * here so every link can safely append a path or hash.
 */
export const BASE_URL: string = (() => {
  const b = import.meta.env.BASE_URL;
  return b.endsWith('/') ? b : b + '/';
})();

/** Join the site base with a route or hash without doubling or dropping the slash. */
export function withBase(path = ''): string {
  return BASE_URL + path.replace(/^\//, '');
}
