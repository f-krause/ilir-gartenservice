import type { ImageMetadata } from 'astro';

/*
 * Bridges the string-keyed content model in `src/data/site.ts` to real image
 * imports so components can hand them to Astro's <Image>/<Picture> (astro:assets),
 * which generates responsive, compressed, modern-format variants at build time.
 *
 * Reference photos live in `src/assets/reference/` (NOT `public/`) — only images
 * imported through the bundler can be optimized. Keyed by filename, which is
 * content-hashed and therefore unique.
 */
const modules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/reference/*.{webp,png,jpg,jpeg,avif}',
  { eager: true },
);

const byFilename = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(modules)) {
  const filename = path.split('/').pop();
  if (filename) byFilename.set(filename, mod.default);
}

/** Resolve a `site.ts` image path (e.g. `assets/reference/foo.webp`) to its ImageMetadata. */
export function refImage(src: string): ImageMetadata {
  const filename = src.split('/').pop() ?? src;
  const image = byFilename.get(filename);
  if (!image) {
    throw new Error(
      `refImage: no asset for "${src}". Known: ${[...byFilename.keys()].join(', ')}`,
    );
  }
  return image;
}
