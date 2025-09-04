#!/bin/sh

if [ ! -d "/node_modules" ]; then
    npm install
fi
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build
exec npm run dev
