#!/bin/zsh
# Cleanup MVP folder
# Removes old server code from root level (duplicates are in server/ folder)

set -e

SCRIPT_DIR="$( cd "$( dirname "${(%):-%x}" )" && pwd )"
MVP_ROOT="$( cd "$SCRIPT_DIR/.." && pwd )"
cd "$MVP_ROOT"

echo "🧹 Cleaning up MVP folder..."
echo ""

# Remove old server code folders
if [ -d "app" ]; then
  rm -rf app
  echo "   ✓ Removed app/ folder"
fi

if [ -d "queries" ]; then
  rm -rf queries
  echo "   ✓ Removed queries/ folder"
fi

# Remove old configuration files from root
if [ -f "requirements.txt" ]; then
  rm requirements.txt
  echo "   ✓ Removed requirements.txt"
fi

# Keep .env.example if it's moved to server/
if [ -f ".env.example" ] && [ ! -f "server/.env.example" ]; then
  cp .env.example server/.env.example
fi
if [ -f ".env.example" ]; then
  rm .env.example
  echo "   ✓ Removed .env.example"
fi

echo ""
echo "✅ Cleanup Complete!"
echo ""
echo "📁 Final MVP Structure:"
echo ""
echo "MVP/"
echo "├── server/                ← All server code"
echo "├── interface/              ← All frontend code"
echo "├── scripts/                ← Utility scripts"
echo "├── docs/                   ← Documentation"
echo "├── README.md              ← Main guide"
echo "└── .gitignore"
echo ""
echo "Ready to use! Run: ./scripts/setup.sh"
echo ""
