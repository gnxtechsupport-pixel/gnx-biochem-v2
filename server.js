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

app
  .prepare()
  .then(() => {
    const server = http.createServer((req, res) => {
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
