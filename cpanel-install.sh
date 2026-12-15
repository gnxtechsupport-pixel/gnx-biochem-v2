#!/usr/bin/env bash
# GNX Biochem — GoDaddy cPanel One-Click Terminal Installer
# Run inside your cPanel Node.js Application Root directory:
#   bash cpanel-install.sh

set -euo pipefail

echo "============================================================"
echo "  GNX Biochem E-Commerce — GoDaddy cPanel Installer"
echo "============================================================"

if ! command -v node >/dev/null 2>&1; then
  echo "ERROR: Node.js not found in PATH."
  echo "Activate your cPanel Node.js virtual environment first (copy the"
  echo "'source /home/.../nodevenv/.../bin/activate' command shown at the"
  echo "top of cPanel -> Setup Node.js App), then re-run: bash cpanel-install.sh"
  exit 1
fi

echo "Node.js: $(node -v)"
echo "NPM:     $(npm -v)"

echo ""
echo "[1/3] Installing production dependencies (mysql2, next, react, razorpay)..."
npm install --omit=dev --no-audit --no-fund

echo ""
echo "[2/3] Checking pre-built Next.js production bundle (.next)..."
if [ ! -f ".next/BUILD_ID" ]; then
  echo ".next bundle not found — building production bundle now..."
  npm install --no-audit --no-fund
  npm run build
else
  echo "Pre-built .next bundle verified (BUILD_ID: $(cat .next/BUILD_ID))."
fi

echo ""
echo "[3/3] Restarting Passenger app (touch tmp/restart.txt)..."
mkdir -p tmp
touch tmp/restart.txt

echo ""
echo "============================================================"
echo "  READY! Complete MySQL setup in 1 click in your browser:"
echo "  https://YOUR-DOMAIN.com/install"
echo "============================================================"
