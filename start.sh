#!/bin/bash
# AppShelf (Cursor parallel) — Forge Portal launcher
# Binds Next dev server to 127.0.0.1:3011
set -e
cd "$(dirname "$0")"

if [ ! -d node_modules ]; then
  npm install
fi

exec npm run dev -- -p 3011 -H 127.0.0.1
