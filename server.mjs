// سرور کوچیک محلی: node server.mjs   (برای باز کردن روی گوشی: node server.mjs --lan)
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { networkInterfaces } from 'node:os';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('.', import.meta.url));
const PORT = Number(process.env.PORT) || 4173;
const LAN = process.argv.includes('--lan');
const URL_ = `http://localhost:${PORT}`;
const openBrowser = () => { if (process.argv.includes('--open') && process.platform === 'win32') spawn('cmd', ['/c', 'start', '', URL_], { stdio: 'ignore' }); };
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif', '.webm': 'video/webm', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };

createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (path.endsWith('/')) path += 'index.html';
    const file = normalize(join(ROOT, path));
    if (!file.startsWith(ROOT.endsWith(sep) ? ROOT : ROOT + sep) || !TYPES[extname(file)]) throw 0;
    const { size } = await stat(file);
    const head = { 'Content-Type': TYPES[extname(file)], 'Cache-Control': 'no-cache', 'Accept-Ranges': 'bytes' };
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (m && (m[1] || m[2])) { // ویدیو تکه‌تکه خونده می‌شه
      const start = m[1] ? +m[1] : Math.max(0, size - +m[2]);
      const end = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
      if (start > end) { res.writeHead(416, { 'Content-Range': `bytes */${size}` }).end(); return; }
      res.writeHead(206, { ...head, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': end - start + 1 });
      createReadStream(file, { start, end }).on('error', () => res.destroy()).pipe(res);
    } else {
      res.writeHead(200, { ...head, 'Content-Length': size });
      if (req.method === 'HEAD') res.end(); else createReadStream(file).on('error', () => res.destroy()).pipe(res);
    }
  } catch { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('پیدا نشد'); }
}).on('error', (e) => {
  if (e.code !== 'EADDRINUSE') throw e;
  console.log(`Already running: ${URL_}`); openBrowser();
}).listen(PORT, LAN ? '0.0.0.0' : '127.0.0.1', () => {
  console.log(`Filmnet club: ${URL_}`); openBrowser();
  if (LAN) for (const n of Object.values(networkInterfaces()).flat()) if (n.family === 'IPv4' && !n.internal) console.log(`On your phone (same Wi-Fi): http://${n.address}:${PORT}`);
});
