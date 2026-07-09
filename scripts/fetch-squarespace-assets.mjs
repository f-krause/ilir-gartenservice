import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const manifestPath = path.join(root, 'source/squarespace/asset-manifest.json');
const assetsDir = path.join(root, 'public/assets/reference');
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));

await mkdir(assetsDir, { recursive: true });

const results = [];

for (const asset of manifest) {
  const destination = path.join(root, 'public', asset.localPath);
  const url = asset.sourceUrl;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`);
    }

    const bytes = new Uint8Array(await response.arrayBuffer());
    await writeFile(destination, bytes);
    results.push({
      ...asset,
      bytes: bytes.length,
      contentType: response.headers.get('content-type') ?? undefined,
      status: 'downloaded'
    });
    console.log(`downloaded ${asset.localPath}`);
  } catch (error) {
    results.push({
      ...asset,
      status: 'failed',
      error: error instanceof Error ? error.message : String(error)
    });
    console.warn(`failed ${url}: ${error instanceof Error ? error.message : error}`);
  }
}

await writeFile(
  path.join(root, 'source/squarespace/asset-downloads.json'),
  `${JSON.stringify(results, null, 2)}\n`
);
