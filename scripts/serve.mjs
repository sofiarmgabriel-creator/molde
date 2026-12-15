// Tiny local web server for the docs site and previews: npm run serve, then open http://127.0.0.1:8123/ (it opens the docs)
// npm run serve:phone also lets your phone (on the same Wi-Fi) open it; it prints the address to type.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
// Normally only this computer can open it. With --phone (npm run serve:phone) other devices on the same Wi-Fi can too.
const PHONE = process.argv.includes('--phone');
const PORT = Number(process.env.PORT) || (PHONE ? 8124 : 8123);
const HOST = PHONE ? '0.0.0.0' : '127.0.0.1';
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };

createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  if (path.endsWith('/')) path += 'index.html';
  try {
    const body = await readFile(join(ROOT, path));
    res.writeHead(200, { 'Content-Type': TYPES[extname(path)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
  }
}).listen(PORT, HOST, async () => {
  console.log(`Serving the design system at http://127.0.0.1:${PORT}/`);
  if (PHONE) {
    const { networkInterfaces } = await import('node:os');
    const ips = Object.values(networkInterfaces()).flat().filter((i) => i && i.family === 'IPv4' && !i.internal).map((i) => i.address);
    ips.forEach((ip) => console.log(`On your phone (same Wi-Fi): http://${ip}:${PORT}/docs/`));
  }
});
