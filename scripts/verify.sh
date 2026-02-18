#!/bin/zsh
# Verify MVP Setup
# Checks that all necessary files and folders exist

set -e

SCRIPT_DIR="$( cd "$( dirname "${(%):-%x}" )" && pwd )"
MVP_ROOT="$( cd "$SCRIPT_DIR/.." && pwd )"
cd "$MVP_ROOT"

echo "🔍 MVP Verification Script"
echo "========================================"
echo ""

ERRORS=0

# Check directory structure
echo "1. Checking directory structure..."
if [ -d "server" ] && [ -d "interface" ]; then
  echo "   ✅ server/ and interface/ folders exist"
else
  echo "   ❌ Missing server/ or interface/ folder"
  ERRORS=$((ERRORS + 1))
fi

if [ -d "scripts" ]; then
  echo "   ✅ scripts/ folder exists"
else
  echo "   ❌ Missing scripts/ folder"
  ERRORS=$((ERRORS + 1))
fi

if [ -d "docs" ]; then
  echo "   ✅ docs/ folder exists"
else
  echo "   ⚠️  docs/ folder not found"
fi

echo ""
echo "2. Checking Python setup..."
if [ -d "server/.venv" ]; then
  echo "   ✅ server/.venv exists"

  if server/.venv/bin/python3 -c "import fastapi" 2>/dev/null; then
    echo "   ✅ FastAPI is installed"
  else
    echo "   ⚠️  FastAPI not found"
  fi

  if server/.venv/bin/python3 -c "import psycopg" 2>/dev/null; then
    echo "   ✅ psycopg is installed"
  else
    echo "   ⚠️  psycopg not found"
  fi
else
  echo "   ⚠️  server/.venv not found (run: ./scripts/setup.sh)"
fi

echo ""
echo "3. Checking Node.js setup..."
if [ -d "interface/node_modules" ]; then
  echo "   ✅ interface/node_modules exists"
else
  echo "   ⚠️  interface/node_modules not found (run: ./scripts/setup.sh)"
fi

echo ""
echo "4. Checking configuration files..."
if [ -f "server/.env.example" ]; then
  echo "   ✅ server/.env.example exists"
else
  echo "   ❌ server/.env.example not found"
  ERRORS=$((ERRORS + 1))
fi

if [ -f "interface/.env.example" ]; then
  echo "   ✅ interface/.env.example exists"
else
  echo "   ❌ interface/.env.example not found"
  ERRORS=$((ERRORS + 1))
fi

if [ -f "server/requirements.txt" ]; then
  echo "   ✅ server/requirements.txt exists"
else
  echo "   ❌ server/requirements.txt not found"
  ERRORS=$((ERRORS + 1))
fi

if [ -f "interface/package.json" ]; then
  echo "   ✅ interface/package.json exists"
else
  echo "   ❌ interface/package.json not found"
  ERRORS=$((ERRORS + 1))
fi

echo ""
echo "5. Checking scripts..."
for script in setup.sh run_backend.sh run_frontend.sh cleanup.sh verify.sh; do
  if [ -f "scripts/$script" ]; then
    echo "   ✅ scripts/$script exists"
  else
    echo "   ⚠️  scripts/$script not found"
  fi
done

echo ""
echo "6. Checking documentation..."
if [ -d "docs" ]; then
  DOC_COUNT=$(ls docs/*.md 2>/dev/null | wc -l)
  echo "   ✅ docs/ folder with $DOC_COUNT .md files"
else
  echo "   ⚠️  docs/ folder not found"
fi

echo ""
echo "========================================"
if [ $ERRORS -eq 0 ]; then
  echo "✅ Verification Complete! All essential files exist."
else
  echo "⚠️  $ERRORS error(s) found. Some files are missing."
fi
echo ""
echo "📋 To get started:"
echo "  1. Run: ./scripts/setup.sh"
echo "  2. Start backend: ./scripts/run_backend.sh"
echo "  3. Start frontend: ./scripts/run_frontend.sh"
echo ""
