#!/bin/zsh
# Run Frontend Script
# Starts the React development server with Vite on port 5173

set -e

SCRIPT_DIR="$( cd "$( dirname "${(%):-%x}" )" && pwd )"
MVP_ROOT="$( cd "$SCRIPT_DIR/.." && pwd )"
INTERFACE_DIR="$MVP_ROOT/interface"

# Check if setup has been run
if [ ! -d "$INTERFACE_DIR/node_modules" ]; then
  echo "❌ Error: node_modules not found!"
  echo ""
  echo "Please run setup first:"
  echo "  ./scripts/setup.sh"
  exit 1
fi

echo "🎨 Starting Frontend Development Server..."
echo ""

cd "$INTERFACE_DIR"

if [ -f ".env" ]; then
  echo "Loading environment from .env"
else
  echo "⚠️  .env file not found. Using default API URL: http://127.0.0.1:5555"
  if [ ! -f ".env" ]; then
    cp .env.example .env 2>/dev/null || echo "VITE_API_BASE_URL=http://127.0.0.1:5555" > .env
  fi
fi

echo ""
echo "=========================================="
echo "Vite Development Server Starting"
echo "=========================================="
echo ""
echo "🌐 Frontend Running at: http://localhost:5173"
echo "📡 API Backend at: http://127.0.0.1:5555"
echo ""
echo "Press CTRL+C to stop the server"
echo ""
echo "=========================================="
echo ""

npm run dev -- --host 0.0.0.0 --port 5173
