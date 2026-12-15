/**
 * Cross-platform Next.js production runner that forces NODE_ENV=production.
 * Prevents non-standard NODE_ENV values (e.g., "preview" / "publish" on PaaS builders)
 * from breaking Next.js 15 /_error & /404 prerendering, and cleans .next/cache after build.
 */

import { spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const mode = process.argv[2] === 'build' ? 'build' : 'start';
const root = process.cwd();
const env = { ...process.env, NODE_ENV: 'production', HOSTNAME: '0.0.0.0' };
const localBin = path.join(root, 'node_modules', '.bin', process.platform === 'win32' ? 'next.cmd' : 'next');
const cmd = fs.existsSync(localBin) ? localBin : (process.platform === 'win32' ? 'npx.cmd' : 'npx');
const modeArgs =
  mode === 'start'
    ? ['start', '-H', '0.0.0.0', '-p', String(env.PORT || '3000')]
    : ['build'];
const args = fs.existsSync(localBin) ? modeArgs : ['next', ...modeArgs];

const res = spawnSync(cmd, args, {
  cwd: root,
  stdio: 'inherit',
  env,
  shell: process.platform === 'win32',
});

if (res.error) {
  console.error(`[next-prod] Failed to spawn next ${mode}:`, res.error);
  process.exit(1);
}
if (res.status !== 0) {
  process.exit(res.status ?? 1);
}

if (mode === 'build') {
  const cacheDir = path.join(root, '.next', 'cache');
  if (fs.existsSync(cacheDir)) {
    fs.rmSync(cacheDir, { recursive: true, force: true });
  }
}
