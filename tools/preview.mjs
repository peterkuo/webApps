import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';

const types = {
  '.json': 'application/json; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png'
};
const port = Number(process.argv[2] || 4173);
createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  const file = path === '/' ? 'index.html'
    : path === '/feedback' || path === '/feedback/' ? 'feedback/index.html'
      : path.slice(1);
  if (/^(startup\.js|i18n\/[a-z]{2}(?:-[A-Z]{2})?\.json|index\.html|versions\.js|history\/(?:index\.json|v\d{3,}\.html)|offline\.html|LICENSE|download\.js|style\.css|app\.js|directory-view\.js|version\.js|locales\.js|site\.js|sitemap\.xml|sw\.js|home-names\.js|manifest(?:-[a-z]{2}(?:-[A-Z]{2})?)?\.webmanifest|icons\/app-\d+\.png|feedback\/(?:index\.html|style\.css|app\.js|locales\.js|apps\.js|config\.js))$/.test(file)) {
    try {
      const data = await readFile(new URL('../' + file, import.meta.url));
      res.writeHead(200, { 'Content-Type': types[extname(file)] || 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache' });
      res.end(data);
      return;
    } catch { /* Report missing assets below. */ }
  }
  res.writeHead(404).end();
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port));
