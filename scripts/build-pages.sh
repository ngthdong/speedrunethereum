#!/usr/bin/env bash
# Builds one challenge frontend as a static site for GitHub Pages.
# Usage: scripts/build-pages.sh challenge-dex   (output: challenge-dex/packages/nextjs/out)
set -euo pipefail
name=$1
cd "$(dirname "$0")/../$name/packages/nextjs"

# A static export cannot contain API routes, so move them aside while building
if [ -d app/api ]; then
  stash=$(mktemp -d)
  mv app/api "$stash/api"
  trap 'mv "$stash/api" app/api; rmdir "$stash"' EXIT
fi

NEXT_PUBLIC_IPFS_BUILD=true \
NEXT_PUBLIC_BASE_PATH="/speedrunethereum/$name" \
NEXT_PUBLIC_PRODUCTION_URL=ngthdong.github.io \
NEXT_TELEMETRY_DISABLED=1 \
  yarn next build
