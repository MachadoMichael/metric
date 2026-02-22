#!/bin/bash
# Quick Setup Script
# Run this to get everything up and running quickly

echo "🚀 Starting MVP Setup..."
echo ""

# Make scripts executable
echo "📝 Making scripts executable..."
chmod +x scripts/*.sh

echo "✅ Scripts are now executable"
echo ""

# Start services with clean database
echo "🐳 Starting Docker services with clean database..."
make db-reset

echo ""
echo "================================"
echo "✅ Setup Complete!"
echo "================================"
echo ""
echo "Your MVP is now running!"
echo ""
echo "Access Points:"
echo "  Frontend:  http://localhost:5173"
echo "  Backend:   http://localhost:5555"
echo "  Database:  localhost:5432"
echo ""
echo "Health Check:"
echo "  curl http://localhost:5555/health"
echo ""
echo "Useful Commands:"
echo "  make help       - Show all available commands"
echo "  make logs-back  - View backend logs"
echo "  make logs-front - View frontend logs"
echo "  make down       - Stop all services"
echo ""
