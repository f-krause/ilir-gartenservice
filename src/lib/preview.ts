import sharp from 'sharp';
import type { ImageMetadata } from 'astro';

/*
 * A ~300-byte blurred preview of a photo, inlined as the background of its frame so something
 * shows at once on slow connections. The photo itself stays hidden until it has fully loaded and
 * then fades in over the preview (global.css, img[data-fade]) instead of painting top-down.
 *
 * Reads the source file through `fsPath`, which Astro sets on imported images but keeps private.
 * If a future Astro drops it, photos simply load without a preview.
 */
const WIDTH = 24;
const cache = new Map<string, Promise<string | undefined>>();

async function render(file: string): Promise<string | undefined> {
  try {
    // A preview would show through see-through areas once the photo has loaded.
    if (!(await sharp(file).stats()).isOpaque) return undefined;
    const { data, info } = await sharp(file).rotate().resize({ width: WIDTH }).webp({ quality: 40 }).toBuffer({ resolveWithObject: true });
    // The preview overhangs the viewBox by 3px on each side so the blur's soft, transparent edges
    // fall outside the visible area.
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${info.width} ${info.height}' preserveAspectRatio='none'><filter id='b'><feGaussianBlur stdDeviation='1'/></filter><image x='-3' y='-3' width='${info.width + 6}' height='${info.height + 6}' preserveAspectRatio='none' filter='url(#b)' href='data:image/webp;base64,${data.toString('base64')}'/></svg>`;
    // Escape only what a data URL in CSS needs; base64 stays as is, which keeps the page smaller.
    return `url("data:image/svg+xml,${svg.replace(/%/g, '%25').replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E')}")`;
  } catch {
    return undefined;
  }
}

/**
 * Inline style that paints the blurred preview of `image` on its frame. `position` should match
 * the photo's `object-position`; the frame is assumed to crop the photo like `object-fit: cover`.
 */
export async function previewStyle(image: ImageMetadata, position = 'center'): Promise<string | undefined> {
  const file = (image as ImageMetadata & { fsPath?: string }).fsPath;
  if (!file) return undefined;
  if (!cache.has(file)) cache.set(file, render(file));
  const url = await cache.get(file);
  return url && `background-image:${url};background-size:cover;background-position:${position};background-repeat:no-repeat`;
}

/** Attributes for a photo's <img> that fades in over its preview once loaded. */
export const fadeIn = {
  'data-fade': '',
  onload: "this.dataset.loaded=''",
  onerror: "this.dataset.loaded=''",
};
