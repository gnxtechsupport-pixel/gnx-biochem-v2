/**
 * GNX Biochem E-Commerce — GoDaddy cPanel / Phusion Passenger Production Entrypoint
 *
 * In cPanel -> Software -> Setup Node.js App:
 *   Application startup file: server.js
 *   Node.js version: 20.x or 22.x
 *   Application mode: Production
 */

const fs = require('fs');
const path = require('path');
const http = require('http');

// Load .env from application root without overriding cPanel environment variables
function loadDotEnv() {
  const envPath = path.join(__dirname, '.env');
  if (!fs.existsSync(envPath)) return;
  try {
    const raw = fs.readFileSync(envPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq <= 0) continue;
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (process.env[key] === undefined) {
        process.env[key] = val;
      }
    }
  } catch (err) {
    console.warn('[GNX] Could not read .env:', err.message);
  }
}

loadDotEnv();

process.env.NODE_ENV = 'production';
const next = require('next');

const port = parseInt(process.env.PORT || '3000', 10);
const hostname = process.env.BIND_HOST || '0.0.0.0';

const app = next({ dev: false, dir: __dirname, hostname, port });
const handle = app.getRequestHandler();

const IMG_ROOT = path.join(__dirname, 'public', 'assets', 'img');
const MIME_BY_EXT = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
};

function tryServeProductImage(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return false;
  const rawUrl = req.url || '';
  let pathname = '';
  try {
    pathname = decodeURIComponent(rawUrl.split('?')[0] || '');
  } catch {
    return false;
  }
  if (!pathname.startsWith('/assets/img/')) return false;
  const rel = pathname.slice('/assets/img/'.length);
  if (!rel || rel.includes('..') || rel.includes('\\')) return false;
  const absPath = path.resolve(IMG_ROOT, rel);
  if (!absPath.startsWith(path.resolve(IMG_ROOT) + path.sep)) return false;
  if (!fs.existsSync(absPath)) return false;
  const stat = fs.statSync(absPath);
  if (!stat.isFile()) return false;
  const ext = path.extname(absPath).toLowerCase();
  res.statusCode = 200;
  res.setHeader('Content-Type', MIME_BY_EXT[ext] || 'application/octet-stream');
  res.setHeader('Content-Length', stat.size);
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  res.setHeader('Last-Modified', stat.mtime.toUTCString());
  if (req.method === 'HEAD') {
    res.end();
    return true;
  }
  fs.createReadStream(absPath).pipe(res);
  return true;
}

app
  .prepare()
  .then(() => {
    const server = http.createServer((req, res) => {
      if (tryServeProductImage(req, res)) return;
      handle(req, res).catch(err => {
        console.error('[GNX] Request error:', err);
        if (!res.headersSent) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'text/plain; charset=utf-8');
          res.end('Internal Server Error');
        }
      });
    });

    server.listen(port, hostname, () => {
      console.log(`[GNX Biochem] Server ready on http://${hostname}:${port}`);
    });
  })
  .catch(err => {
    console.error('[GNX Biochem] Failed to start Next.js server:', err);
    process.exit(1);
  });
