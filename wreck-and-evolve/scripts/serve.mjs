// Smallest possible static server, for tests and capture scripts.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png', '.svg': 'image/svg+xml' };
export const serve = (dir = 'dist', headers = {}) => new Promise((res) => {
  const s = createServer(async (q, r) => { const f = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)); try { const b = await readFile(join(dir, f === '/' ? 'index.html' : f)); r.writeHead(200, { ...headers, 'content-type': T[extname(f)] ?? (f === '/' ? 'text/html' : 'application/octet-stream') }); r.end(b); } catch { r.writeHead(f === '/favicon.ico' ? 204 : 404); r.end(); } });
  s.listen(0, '127.0.0.1', () => res({ url: `http://127.0.0.1:${s.address().port}/`, close: () => s.close() }));
});
