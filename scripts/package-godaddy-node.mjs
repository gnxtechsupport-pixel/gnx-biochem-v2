/**
 * Builds a clean source ZIP tailored for GoDaddy Managed Node.js Hosting ("Upload a zip"):
 *   dist-cpanel/gnx-biochem-godaddy-node.zip
 *
 * Follows GoDaddy Node.js Hosting requirements:
 * - package.json at top level with name, version, main ("server.js"), build ("next build"), start ("node server.js")
 * - Build dependencies (typescript, @types/*) included in dependencies so production install can run `next build`
 * - Excludes node_modules, .next, .env, data/pgdata
 * - POSIX forward-slash '/' ZIP entry paths for Linux extraction
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'dist-cpanel');
const STAGE_DIR = path.join(OUT_DIR, 'stage-godaddy');
const ZIP_PATH = path.join(OUT_DIR, 'gnx-biochem-godaddy-node.zip');

function copyRecursive(src, dest, skipNames = new Set()) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (skipNames.has(entry)) continue;
      copyRecursive(path.join(src, entry), path.join(dest, entry), skipNames);
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

fs.rmSync(STAGE_DIR, { recursive: true, force: true });
fs.mkdirSync(STAGE_DIR, { recursive: true });

// Prepare GoDaddy-compliant package.json (build deps inside dependencies, main=server.js, build & start scripts)
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const gdPkg = {
  name: pkg.name,
  version: pkg.version,
  private: true,
  main: 'server.js',
  engines: { node: '>=20.0.0' },
  scripts: {
    dev: 'next dev',
    build: 'NODE_ENV=production next build && rm -rf .next/cache',
    start: 'NODE_ENV=production next start',
  },
  dependencies: {
    ...(pkg.dependencies || {}),
    typescript: pkg.devDependencies?.typescript || '^5.7.3',
    '@types/node': pkg.devDependencies?.['@types/node'] || '^22.10.0',
    '@types/pg': pkg.devDependencies?.['@types/pg'] || '^8.11.11',
    '@types/react': pkg.devDependencies?.['@types/react'] || '^19.0.0',
    '@types/react-dom': pkg.devDependencies?.['@types/react-dom'] || '^19.0.0',
  },
};
fs.writeFileSync(path.join(STAGE_DIR, 'package.json'), JSON.stringify(gdPkg, null, 2) + '\n', 'utf8');

const filesToCopy = [
  'server.js',
  'next.config.mjs',
  'tsconfig.json',
  'next-env.d.ts',
  '.env.example',
];
for (const f of filesToCopy) {
  const src = path.join(ROOT, f);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(STAGE_DIR, f));
}

copyRecursive(path.join(ROOT, 'src'), path.join(STAGE_DIR, 'src'));
copyRecursive(path.join(ROOT, 'public'), path.join(STAGE_DIR, 'public'));
copyRecursive(path.join(ROOT, 'db'), path.join(STAGE_DIR, 'db'));

if (fs.existsSync(ZIP_PATH)) fs.unlinkSync(ZIP_PATH);

console.log('[GoDaddy Node Packager] Creating Linux-compatible source ZIP...');
if (process.platform === 'win32') {
  const psScript = `
    Add-Type -AssemblyName System.IO.Compression
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $src = '${STAGE_DIR.replace(/'/g, "''")}'
    $zipPath = '${ZIP_PATH.replace(/'/g, "''")}'
    $zip = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)
    try {
      Get-ChildItem -LiteralPath $src -Recurse -File -Force | ForEach-Object {
        $rel = $_.FullName.Substring($src.Length + 1).Replace('\\', '/')
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
      }
    } finally {
      $zip.Dispose()
    }
  `;
  execSync(`powershell -NoProfile -Command "${psScript.replace(/\r?\n/g, '; ')}"`, { stdio: 'inherit' });
} else {
  execSync(`zip -r "${ZIP_PATH}" .`, { cwd: STAGE_DIR, stdio: 'inherit' });
}

fs.rmSync(STAGE_DIR, { recursive: true, force: true });

const sizeMb = (fs.statSync(ZIP_PATH).size / (1024 * 1024)).toFixed(2);
console.log(`✓ Created GoDaddy Managed Node.js ZIP: ${ZIP_PATH} (${sizeMb} MB)`);
