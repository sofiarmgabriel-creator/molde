// Local web server for the portfolio site (the pilot product): npm run serve:portfolio, then open http://127.0.0.1:8130/
// npm run serve:portfolio:phone also lets your phone (on the same Wi-Fi) open it; it prints the address to type.
// The address for the phone changes when you change Wi-Fi, so restart it and use the new address it prints.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../../Web-site/portfolio-site/', import.meta.url));
const PHONE = process.argv.includes('--phone');
const PORT = Number(process.env.PORT) || (PHONE ? 8131 : 8130);
const HOST = PHONE ? '0.0.0.0' : '127.0.0.1';
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.mp4': 'video/mp4', '.webm': 'video/webm', '.woff2': 'font/woff2' };

createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  if (path.endsWith('/')) path += 'index.html';
  try {
    const body = await readFile(join(ROOT, path));
    res.writeHead(200, { 'Content-Type': TYPES[extname(path).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
  }
}).listen(PORT, HOST, async () => {
  console.log(`Serving the portfolio at http://127.0.0.1:${PORT}/`);
  if (PHONE) {
    const { networkInterfaces } = await import('node:os');
    const ips = Object.values(networkInterfaces()).flat().filter((i) => i && i.family === 'IPv4' && !i.internal).map((i) => i.address);
    ips.forEach((ip) => console.log(`On your phone (same Wi-Fi): http://${ip}:${PORT}/`));
  }
});
