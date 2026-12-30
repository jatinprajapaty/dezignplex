// Downloads the full-resolution originals from Framer's CDN (needs internet).
// Files land in public/assets/originals/ — swap paths in src/data/content.ts to use them.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
const { assets } = JSON.parse(readFileSync(new URL('../asset-manifest.json', import.meta.url)));
mkdirSync('public/assets/originals', { recursive: true });
for (const a of assets.filter((a) => a.original)) {
  const res = await fetch(a.original);
  if (!res.ok) { console.warn('skip', a.original, res.status); continue; }
  const ext = a.original.split('.').pop();
  const name = basename(a.local).replace(/\.\w+$/, '.' + ext);
  writeFileSync('public/assets/originals/' + name, Buffer.from(await res.arrayBuffer()));
  console.log('saved', name);
}
