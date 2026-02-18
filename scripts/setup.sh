#!/bin/zsh
# MVP Setup Script
# Initializes the complete project environment (backend + frontend)

set -e

echo "=========================================="
echo "Attendance & Service Ticket Management MVP"
echo "Setup Automation"
echo "=========================================="
echo ""

SCRIPT_DIR="$( cd "$( dirname "${(%):-%x}" )" && pwd )"
MVP_ROOT="$( cd "$SCRIPT_DIR/.." && pwd )"
cd "$MVP_ROOT"

echo "1️⃣  Setting up Server..."
if [ ! -d "$MVP_ROOT/server/.venv" ]; then
  echo "   Creating Python virtual environment..."
  python3 -m venv "$MVP_ROOT/server/.venv"
fi

echo "   Activating virtual environment..."
source "$MVP_ROOT/server/.venv/bin/activate"

echo "   Installing Python dependencies..."
pip install -q -r "$MVP_ROOT/server/requirements.txt"
echo "   ✓ Server dependencies installed"

echo ""
echo "2️⃣  Setting up Interface..."

if [ ! -d "$MVP_ROOT/interface/node_modules" ]; then
  echo "   Installing npm dependencies..."
  cd "$MVP_ROOT/interface"
  npm install --silent
  cd "$MVP_ROOT"
  echo "   ✓ Interface dependencies installed"
else
  echo "   ✓ node_modules already exists"
fi

echo ""
echo "=========================================="
echo "✅ Setup Complete!"
echo "=========================================="
echo ""
echo "📋 Next Steps:"
echo ""
echo "Option 1 - Run Both (Recommended):"
echo "  ./scripts/run_backend.sh  # Terminal 1"
echo "  ./scripts/run_frontend.sh # Terminal 2"
echo ""
echo "Option 2 - Manual Start:"
echo ""
echo "  Backend:"
echo "    cd server"
echo "    source .venv/bin/activate"
echo "    export DATABASE_URL=postgresql://postgres:postgres@localhost:5432/attendance_mvp"
echo "    python3 -m uvicorn app.main:app --reload --port 5555"
echo ""
echo "  Frontend:"
echo "    cd interface"
echo "    npm run dev"
echo ""
echo "🌐 Access the Application:"
echo "  • Interface: http://localhost:5173"
echo "  • API Docs: http://127.0.0.1:5555/docs"
echo ""
