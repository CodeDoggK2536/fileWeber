#!/bin/bash
echo "========================================"
echo "  fileWeber - File Server"
echo "========================================"
echo ""

if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
    echo ""
fi

echo "Starting server..."
echo ""
node server.js
