#!/bin/sh
set -eu
cd /workspace
if [ -f /workspace/.grok/neon-url ]; then
  DATABASE_URL="$(cat /workspace/.grok/neon-url)"
  export DATABASE_URL
  node -e 'const h=require("fs").readFileSync("/workspace/.grok/neon-url","utf8").split("@")[1].split("/")[0].split(".")[0]; console.log("[preview] db host", h)'
fi
node scripts/preview.mjs stop || true
if curl -sf -o /dev/null --max-time 2 http://127.0.0.1:8080/; then
  exit 0
fi
npm run dev >>/tmp/app-startup.log 2>&1 &
