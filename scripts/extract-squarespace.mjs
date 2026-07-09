import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const sourceDir = path.join(root, 'source/squarespace');
const pagesDir = path.join(sourceDir, 'pages');
const dataDir = path.join(root, 'src/data');

const pageFiles = [
  ['home', path.join(pagesDir, 'home.html')],
  ['leistungen', path.join(pagesDir, 'leistungen.html')],
  ['kontakt', path.join(pagesDir, 'kontakt.html')]
];

function decodeEntities(value) {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

function stripTags(value) {
  return decodeEntities(
    value
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|h1|h2|h3|li)>/gi, '\n')
      .replace(/<[^>]*>/g, ' ')
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .replace(/[ \t]{2,}/g, ' ')
      .trim()
  );
}

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function normalizeUrl(url) {
  const clean = decodeEntities(url).replace(/[",\]]+$/g, '');
  if (clean.startsWith('//')) return `https:${clean}`;
  if (clean.startsWith('http://static1.squarespace.com')) return clean.replace('http://', 'https://');
  return clean;
}

function imageSlug(url) {
  const parsed = new URL(url);
  const segments = parsed.pathname.split('/').filter(Boolean);
  const filename = decodeURIComponent(segments.at(-1) || 'asset');
  const uuid = segments.at(-2) || 'asset';
  const ext = '.webp';
  const originalExt = path.extname(filename);
  const base = path.basename(filename, originalExt).replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
  return `${base || 'asset'}-${uuid.slice(0, 8)}${ext.toLowerCase()}`;
}

function extractMeta(html) {
  const meta = {};
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1];
  const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1];
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)?.[1];
  if (title) meta.title = decodeEntities(title);
  if (description) meta.description = decodeEntities(description);
  if (canonical) meta.canonical = decodeEntities(canonical);
  return meta;
}

function extractTextBlocks(html) {
  return unique([...html.matchAll(/<div class="sqs-html-content"[^>]*>([\s\S]*?)<\/div>/g)].map((match) => stripTags(match[1])));
}

function extractNavigation(html) {
  const items = [];
  const navBlock = html.match(/<nav class="header-nav-list">([\s\S]*?)<\/nav>/)?.[1] ?? '';
  const re = /<div class="header-nav-item[\s\S]*?<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
  for (const match of navBlock.matchAll(re)) {
    const label = stripTags(match[2]);
    if (label) items.push({ label, href: decodeEntities(match[1]) });
  }
  return unique(items.map((item) => JSON.stringify(item))).map((item) => JSON.parse(item));
}

function extractLinks(html) {
  return unique([...html.matchAll(/href="([^"]+)"/g)].map((match) => decodeEntities(match[1]))).filter((href) => {
    return href.startsWith('/') || href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:');
  });
}

function extractImages(html) {
  const urls = unique(
    [
      ...[...html.matchAll(/(?:src|data-src|data-image|content|href)="([^"]+\.(?:png|jpe?g|webp|avif|ico)(?:\?[^"]*)?)"/gi)].map((match) => match[1]),
      ...[...html.matchAll(/https?:\/\/[^"'<>) ]+\.(?:png|jpe?g|webp|avif|ico)(?:\?format=\d+w)?/gi)].map((match) => match[0]),
      ...[...html.matchAll(/\/\/images\.squarespace-cdn\.com\/[^"'<>) ]+\.(?:png|jpe?g|webp|avif|ico)(?:\?format=\d+w)?/gi)].map((match) => match[0])
    ].map(normalizeUrl)
  );

  const originals = unique(urls.map((url) => url.replace(/\?format=\d+w$/, '')));

  return originals.map((url) => ({
    sourceUrl: url,
    localPath: `/assets/reference/${imageSlug(url)}`
  }));
}

function extractColors(cssText) {
  return unique([
    ...cssText.matchAll(/#[0-9a-fA-F]{3,8}\b/g),
    ...cssText.matchAll(/hsla?\([^)]+\)/g),
    ...cssText.matchAll(/rgba?\([^)]+\)/g)
  ].map((match) => match[0]));
}

function extractCssVariables(cssText) {
  const variables = {};
  for (const match of cssText.matchAll(/--([a-zA-Z0-9_-]+)\s*:\s*([^;{}]+);/g)) {
    variables[`--${match[1]}`] = match[2].trim();
  }
  return variables;
}

await mkdir(dataDir, { recursive: true });

try {
  await readFile(path.join(root, '.tmp_squarespace_home.html'), 'utf8').then((html) => {
    return writeFile(path.join(pagesDir, 'home.html'), html);
  });
} catch {}

const pages = {};
let allImages = [];
let allLinks = [];
let homepageHtml = '';

for (const [key, file] of pageFiles) {
  const html = await readFile(file, 'utf8');
  if (key === 'home') homepageHtml = html;
  const images = extractImages(html);
  pages[key] = {
    file: path.relative(root, file),
    meta: extractMeta(html),
    navigation: extractNavigation(html),
    links: extractLinks(html),
    textBlocks: extractTextBlocks(html),
    images
  };
  allImages = allImages.concat(images);
  allLinks = allLinks.concat(pages[key].links);
}

const cssFiles = [
  path.join(sourceDir, 'styles/site.css'),
  path.join(sourceDir, 'styles/static.css')
];
const cssText = (await Promise.all(cssFiles.map((file) => readFile(file, 'utf8')))).join('\n');

const data = {
  source: {
    site: 'https://watermelon-sepia-ffjb.squarespace.com/',
    fetchedAt: new Date().toISOString(),
    referenceProject: '/Users/felixkrause/code/klartext/website'
  },
  site: {
    title: 'Ilir Gartenservice',
    language: 'de-AT',
    description: pages.home?.meta?.description,
    email: 'ilir.gartenservice@gmail.com',
    phone: '+43 699 19056284'
  },
  navigation: pages.home?.navigation ?? [],
  pages,
  assets: unique(allImages.map((asset) => JSON.stringify(asset))).map((asset) => JSON.parse(asset)),
  links: unique(allLinks),
  design: {
    fonts: {
      primary: 'Poppins',
      source: 'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,700;1,300;1,400;1,700'
    },
    colors: extractColors(cssText),
    cssVariables: extractCssVariables(cssText),
    tweaks: {
      maxPageWidth: homepageHtml.match(/"maxPageWidth":"([^"]+)"/)?.[1],
      pagePadding: homepageHtml.match(/"pagePadding":"([^"]+)"/)?.[1],
      headerLogoHeight: homepageHtml.match(/"header-logo-height":"([^"]+)"/)?.[1],
      headerMobileLogoMaxHeight: homepageHtml.match(/"header-mobile-logo-max-height":"([^"]+)"/)?.[1],
      animationStyle: homepageHtml.match(/"tweak-global-animations-animation-style":"([^"]+)"/)?.[1],
      animationType: homepageHtml.match(/"tweak-global-animations-animation-type":"([^"]+)"/)?.[1],
      animationDuration: homepageHtml.match(/"tweak-global-animations-animation-duration":"([^"]+)"/)?.[1]
    }
  }
};

await writeFile(path.join(dataDir, 'squarespace-content.json'), `${JSON.stringify(data, null, 2)}\n`);
await writeFile(
  path.join(sourceDir, 'asset-manifest.json'),
  `${JSON.stringify(data.assets, null, 2)}\n`
);

console.log(`Extracted ${Object.keys(pages).length} pages, ${data.assets.length} original image assets, ${data.design.colors.length} color values.`);
