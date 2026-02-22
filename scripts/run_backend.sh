#!/bin/zsh
# Run Backend Server Script
# Starts the FastAPI backend on port 5555

set -e

SCRIPT_DIR="$( cd "$( dirname "${(%):-%x}" )" && pwd )"
MVP_ROOT="$( cd "$SCRIPT_DIR/.." && pwd )"
SERVER_DIR="$MVP_ROOT/server"

echo "🚀 Starting Backend Server..."
echo ""

# Create or reinitialize virtual environment if needed
if [ ! -d "$SERVER_DIR/.venv" ]; then
  echo "Creating virtual environment..."
  python3 -m venv "$SERVER_DIR/.venv"
fi

echo "Activating virtual environment..."
source "$SERVER_DIR/.venv/bin/activate"

cd "$SERVER_DIR"

# Ensure pip is up to date and install requirements
echo "Installing/updating dependencies..."
pip install --upgrade pip --quiet
pip install --no-cache-dir -r requirements.txt --quiet

echo ""
echo "Setting up environment..."
if [ -f "$SERVER_DIR/.env" ]; then
  export $(cat "$SERVER_DIR/.env" | xargs)
else
  echo "⚠️  Warning: .env file not found in $SERVER_DIR"
  echo "Using default: DATABASE_URL=postgresql://postgres:postgres@postgres:5432/attendance_mvp"
  export DATABASE_URL=postgresql://postgres:postgres@postgres:5432/attendance_mvp
fi

echo ""
echo "=========================================="
echo "FastAPI Server Starting"
echo "=========================================="
echo ""
echo "📍 API Running at: http://0.0.0.0:5555"
echo "📚 Swagger Docs at: http://localhost:5555/docs"
echo ""
echo "Press CTRL+C to stop the server"
echo ""
echo "=========================================="
echo ""

python3 -m uvicorn app.main:app --reload --host 0.0.0.0 --port 5555
