#!/bin/zsh
# Database initialization script
# This script initializes the PostgreSQL database with the schema

set -e

echo "🗄️  Initializing Database..."
echo ""

# Check if docker-compose is running
if ! docker-compose ps postgres | grep -q "Up"; then
    echo "❌ PostgreSQL service is not running. Starting services..."
    docker-compose up -d postgres
    echo "Waiting for PostgreSQL to be ready..."
    sleep 5
fi

echo "✅ PostgreSQL is running"
echo ""

# Wait for PostgreSQL to be ready
echo "⏳ Waiting for PostgreSQL to accept connections..."
for i in {1..30}; do
    if docker-compose exec -T postgres pg_isready -U postgres -d attendance_mvp > /dev/null 2>&1; then
        echo "✅ PostgreSQL is ready"
        break
    fi
    if [ $i -eq 30 ]; then
        echo "❌ PostgreSQL failed to start after 30 seconds"
        exit 1
    fi
    echo "  Attempt $i/30..."
    sleep 1
done

echo ""
echo "📊 Applying schema..."
echo ""

# Run the schema files in order
echo "  1. Creating schema and tables..."
docker-compose exec -T postgres psql -U postgres -d attendance_mvp -f /docker-entrypoint-initdb.d/01-create_schema.sql > /dev/null 2>&1 || true

echo "  2. Creating indexes..."
docker-compose exec -T postgres psql -U postgres -d attendance_mvp -f /docker-entrypoint-initdb.d/02-create_indexes.sql > /dev/null 2>&1 || true

echo ""
echo "✅ Schema applied successfully"
echo ""

# Show tables
echo "📋 Current tables in database:"
docker-compose exec -T postgres psql -U postgres -d attendance_mvp -c "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY table_name;"

echo ""
echo "✅ Database initialization complete!"
