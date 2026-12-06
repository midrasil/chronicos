import { readdirSync, readFileSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const base = (process.env.CHRONICOS_BASE_PATH ?? '').replace(/\/$/, '') + '/';
const pages = new Map(readdirSync(dist, { recursive: true })
  .filter((file) => file.endsWith('.html'))
  .map((file) => [file.replaceAll('\\', '/'), readFileSync(new URL(file.replaceAll('\\', '/'), dist), 'utf8')]));
if (!pages.has('index.html')) throw new Error('Compile o site antes de checar os links.');
const anchors = new Map([...pages].map(([file, html]) => [file,
  new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]))]));
const broken = new Set();
for (const [file, html] of pages) {
  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    const url = new URL(href, `https://book.test${base}${file}`);
    if (url.origin !== 'https://book.test') continue;
    if (!url.pathname.startsWith(base)) {
      broken.add(`${file}: ${href} (fora de ${base})`);
      continue;
    }
    const path = decodeURIComponent(url.pathname.slice(base.length));
    const dest = path.endsWith('.html') ? path : `${path.replace(/\/$/, '')}${path ? '/' : ''}index.html`;
    if (!anchors.has(dest) || (url.hash && !anchors.get(dest).has(decodeURIComponent(url.hash.slice(1))))) {
      broken.add(`${file}: ${href}`);
    }
  }
}
if (broken.size) {
  console.error([...broken].join('\n'));
  process.exitCode = 1;
} else console.log(`Links internos e âncoras verificados em ${pages.size} páginas.`);
