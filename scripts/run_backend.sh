#!/bin/zsh
# Run Backend Server Script
# Starts the FastAPI backend on port 5555

set -e

SCRIPT_DIR="$( cd "$( dirname "${(%):-%x}" )" && pwd )"
MVP_ROOT="$( cd "$SCRIPT_DIR/.." && pwd )"
SERVER_DIR="$MVP_ROOT/server"

# Check if setup has been run
if [ ! -d "$SERVER_DIR/.venv" ]; then
  echo "❌ Error: Virtual environment not found!"
  echo ""
  echo "Please run setup first:"
  echo "  ./scripts/setup.sh"
  exit 1
fi

echo "🚀 Starting Backend Server..."
echo ""
echo "Activating virtual environment..."
source "$SERVER_DIR/.venv/bin/activate"

cd "$SERVER_DIR"

echo ""
echo "Setting up environment..."
if [ -f "$SERVER_DIR/.env" ]; then
  export $(cat "$SERVER_DIR/.env" | xargs)
else
  echo "⚠️  Warning: .env file not found in $SERVER_DIR"
  echo "Using default: DATABASE_URL=postgresql://postgres:postgres@localhost:5432/attendance_mvp"
  export DATABASE_URL=postgresql://postgres:postgres@localhost:5432/attendance_mvp
fi

echo ""
echo "=========================================="
echo "FastAPI Server Starting"
echo "=========================================="
echo ""
echo "📍 API Running at: http://127.0.0.1:5555"
echo "📚 Swagger Docs at: http://127.0.0.1:5555/docs"
echo ""
echo "Press CTRL+C to stop the server"
echo ""
echo "=========================================="
echo ""

python3 -m uvicorn app.main:app --reload --port 5555
