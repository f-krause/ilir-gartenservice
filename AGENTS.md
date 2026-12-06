# AGENTS.md

Keep this file small. It is loaded into every AI context window; link to deeper files instead of inlining them.

## Project

Static Astro migration of the Squarespace site `https://watermelon-sepia-ffjb.squarespace.com/` for Ilir Gartenservice, a German-language garden service site for Vienna and the surrounding area.

The target host is GitHub Pages. Real replicated pages are not implemented yet; current Astro routes are placeholders backed by archived source data and local assets.

## Repo Layout

- `src/pages/` - Astro route placeholders for `/`, `/leistungen`, `/kontakt`
- `src/layouts/`, `src/components/`, `src/styles/` - shared Astro scaffolding and design tokens
- `src/data/squarespace-content.json` - extracted Squarespace text, metadata, navigation, links, asset references, colors, CSS variables, and tweaks
- `src/assets/reference/` - photos the site renders; imported through `src/lib/images.ts` (`refImage`) and served via `astro:assets` (`<Image>`/`<Picture>`) for responsive, compressed AVIF/WebP output
- `public/assets/reference/` - favicons plus the unused Squarespace reference archive (raw WebP, served as-is; NOT optimized)
- `source/squarespace/` - raw fetched Squarespace HTML/CSS plus asset manifests/download logs
- `source/photos/` - job photos from Ilir not used on the site yet (not deployed; move into `src/assets/reference/` to use one)
- `scripts/` - repeatable extraction and asset download scripts
- `.github/workflows/deploy.yml` - GitHub Pages deployment

For anything deeper, read the folder.

## Migration Rules

- Do not implement or redesign the real pages unless the user asks for that phase.
- Use `src/data/squarespace-content.json` and `source/squarespace/pages/*.html` as source of truth for content.
- Use `source/squarespace/styles/*.css` and `src/styles/global.css` as source of truth for captured colors, font, spacing, and Squarespace tweaks.
- Render photos from `src/assets/reference/` via `refImage` + `astro:assets` (never hotlink Squarespace, never `public/` for photos — only `src/` images get optimized). Favicons stay in `public/assets/reference/`.
- Give every photo a blurred preview on its frame and fade it in once loaded: `previewStyle` + `fadeIn` from `src/lib/preview.ts`.
- Preserve the public routes from the source site: `/`, `/leistungen`, `/kontakt`.
- Keep the site German-first (`de-AT`) unless the user asks for localization.

## Commands

- Install: `pnpm install`
- Dev server: `pnpm dev`
- Build/check: `pnpm build`
- Re-extract source data after refetching pages: `pnpm extract:squarespace`
- Re-download source assets from manifest: `pnpm fetch:squarespace-assets`

## GitHub Pages

`astro.config.mjs` defaults to `PUBLIC_BASE_PATH=/ilir-gartenservice` for project Pages. Use `PUBLIC_BASE_PATH=/` when deploying behind a custom domain.

## Further Reading

- `README.md` - setup, migration archive notes, and broader engineering principles
- `source/squarespace/asset-manifest.json` - source URL to local asset mapping
- `source/squarespace/asset-downloads.json` - download status, bytes, and content types
