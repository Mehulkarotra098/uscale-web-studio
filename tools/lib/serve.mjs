// Tiny static server for a built site folder. Handles trailing slashes (/about/ -> about/index.html),
// clean URLs (/about -> about.html) and a 404.html fallback. Used by the QA tools; never serve from
// inside the folder you are building into.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2',
  '.woff': 'font/woff', '.ttf': 'font/ttf', '.mp4': 'video/mp4', '.webm': 'video/webm', '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8', '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.wasm': 'application/wasm',
  '.pdf': 'application/pdf', '.mov': 'video/quicktime', '.m4v': 'video/mp4',
};

function resolve(root, urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0].split('#')[0]);
  const p = path.join(root, clean);
  if (!p.startsWith(root)) return null;
  const tries = [p, path.join(p, 'index.html'), p + '.html'];
  for (const t of tries) { try { if (fs.statSync(t).isFile()) return t; } catch { /* next */ } }
  return null;
}

export function serveDir(root, port = 0) {
  root = path.resolve(root);
  const server = http.createServer((req, res) => {
    let file = resolve(root, req.url);
    let status = 200;
    if (!file) { file = resolve(root, '/404.html'); status = 404; }
    if (!file) { res.writeHead(404); return res.end('not found'); }
    const stat = fs.statSync(file);
    const type = TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream';
    const range = req.headers.range;
    if (range && /^bytes=/.test(range)) {
      const [s, e] = range.replace('bytes=', '').split('-');
      const start = +s || 0; const end = e ? +e : stat.size - 1;
      res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
      return fs.createReadStream(file, { start, end }).pipe(res);
    }
    res.writeHead(status, { 'Content-Type': type, 'Content-Length': stat.size, 'Accept-Ranges': 'bytes' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise(ok => server.listen(port, '127.0.0.1', () => {
    const url = `http://127.0.0.1:${server.address().port}`;
    ok({ url, close: () => new Promise(r => server.close(() => r())) });
  }));
}

// Run directly: node serve.mjs <folder> [port]
if (process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('/serve.mjs')) {
  const [dir = '.', port = '4400'] = process.argv.slice(2);
  serveDir(dir, +port).then(s => console.log('serving ' + path.resolve(dir) + ' at ' + s.url));
}
