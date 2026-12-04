import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../public/', import.meta.url)).slice(0, -1);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.ttf': 'font/ttf', '.mp4': 'video/mp4', '.json': 'application/json; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8'
};

export function serve(port = 3100) {
  const server = createServer(async (req, res) => {
    if (!['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    let path;
    try {
      path = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
    } catch {
      res.writeHead(400).end();
      return;
    }
    if (path === '/') {
      res.writeHead(302, { Location: '/fr/' }).end();
      return;
    }
    let file = resolve(root, '.' + path);
    if (!file.startsWith(root + sep)) {
      res.writeHead(404).end();
      return;
    }
    let status = 200;
    try {
      if ((await stat(file)).isDirectory()) {
        const index = resolve(file, 'index.html');
        await stat(index);
        if (!path.endsWith('/')) {
          res.writeHead(308, { Location: path.split('/').map(encodeURIComponent).join('/') + '/' }).end();
          return;
        }
        file = index;
      }
    } catch {
      status = 404;
      file = resolve(root, '404.html');
    }
    res.writeHead(status, {
      'Content-Type': types[extname(file)] ?? 'application/octet-stream',
      'Content-Security-Policy': "default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
      'X-Content-Type-Options': 'nosniff'
    });
    if (req.method === 'HEAD') res.end();
    else createReadStream(file).on('error', () => res.end()).pipe(res);
  });
  return server.listen(port, '127.0.0.1');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = serve(Number(process.argv[2] || '3100'));
  server.on('listening', () => console.log(`Aperçu local : http://127.0.0.1:${server.address().port}/fr/`));
}
