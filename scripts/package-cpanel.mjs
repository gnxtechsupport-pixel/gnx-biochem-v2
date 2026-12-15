/**
 * Builds and packages a ready-to-upload GoDaddy cPanel + MySQL ZIP bundle:
 *   dist-cpanel/gnx-biochem-cpanel.zip
 *
 * Usage: npm run package:cpanel
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'dist-cpanel');
const STAGE_DIR = path.join(OUT_DIR, 'stage');
const ZIP_PATH = path.join(OUT_DIR, 'gnx-biochem-cpanel.zip');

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

console.log('[GNX cPanel Packager] Checking production build (.next/BUILD_ID)...');
const buildIdPath = path.join(ROOT, '.next', 'BUILD_ID');
if (!fs.existsSync(buildIdPath)) {
  console.log('[GNX cPanel Packager] Running npm run build...');
  execSync('npm run build', { cwd: ROOT, stdio: 'inherit' });
} else {
  console.log(`[GNX cPanel Packager] Using existing production build: ${fs.readFileSync(buildIdPath, 'utf8').trim()}`);
}

// Prepare clean staging folder
fs.rmSync(STAGE_DIR, { recursive: true, force: true });
fs.mkdirSync(STAGE_DIR, { recursive: true });

const filesToCopy = [
  'server.js',
  'next.config.mjs',
  'package.json',
  'package-lock.json',
  '.env.example',
  'cpanel-install.sh',
  'GODADDY-CPANEL-INSTALL.md',
];

for (const f of filesToCopy) {
  const src = path.join(ROOT, f);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(STAGE_DIR, f));
  }
}

// Ensure Unix LF line endings on cpanel-install.sh for Linux cPanel
const shPath = path.join(STAGE_DIR, 'cpanel-install.sh');
if (fs.existsSync(shPath)) {
  const content = fs.readFileSync(shPath, 'utf8').replace(/\r\n/g, '\n');
  fs.writeFileSync(shPath, content, 'utf8');
}

// Copy .next (skip webpack build cache to keep ZIP fast & compact)
copyRecursive(path.join(ROOT, '.next'), path.join(STAGE_DIR, '.next'), new Set(['cache']));

// Copy public/ assets
copyRecursive(path.join(ROOT, 'public'), path.join(STAGE_DIR, 'public'));

// Copy db/ schemas + seed data
copyRecursive(path.join(ROOT, 'db'), path.join(STAGE_DIR, 'db'));

// Create empty tmp/ directory for Passenger restart.txt
fs.mkdirSync(path.join(STAGE_DIR, 'tmp'), { recursive: true });
fs.writeFileSync(path.join(STAGE_DIR, 'tmp', '.keep'), '', 'utf8');

// Remove previous ZIP if present
if (fs.existsSync(ZIP_PATH)) {
  fs.unlinkSync(ZIP_PATH);
}

console.log('[GNX cPanel Packager] Creating Linux-compatible ZIP archive (POSIX / paths)...');
if (process.platform === 'win32') {
  // Use .NET ZipArchive with forward-slash '/' entry paths so Linux cPanel Extract works cleanly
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

// Clean up staging folder
fs.rmSync(STAGE_DIR, { recursive: true, force: true });

const sizeMb = (fs.statSync(ZIP_PATH).size / (1024 * 1024)).toFixed(2);
console.log(`\n✓ Created GoDaddy cPanel package: ${ZIP_PATH} (${sizeMb} MB)`);
