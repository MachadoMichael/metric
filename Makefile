.PHONY: help up down rebuild logs-front logs-back db-reset db-status

help:
	@echo "================================"
	@echo "Available commands:"
	@echo "================================"
	@echo ""
	@echo "Service Management:"
	@echo "  make up              - Start all services (backend, frontend, postgres)"
	@echo "  make down            - Stop all services"
	@echo "  make rebuild         - Rebuild Docker images and start services"
	@echo "  make logs-front      - View frontend logs"
	@echo "  make logs-back       - View backend logs"
	@echo ""
	@echo "Database Management:"
	@echo "  make db-reset        - Reset database (drop and recreate with schema)"
	@echo "  make db-status       - Check database connection status"
	@echo ""
	@echo "Other:"
	@echo "  make help            - Show this help message"
	@echo ""

up:
	@echo "Starting all services..."
	docker-compose up -d
	@echo ""
	@echo "Services starting! Waiting for database to be ready..."
	@sleep 5
	@echo ""
	@echo "Services started!"
	@echo "Frontend: http://localhost:5173"
	@echo "Backend: http://localhost:5555"
	@echo "Database: localhost:5432"
	@echo ""
	@echo "Check health: curl http://localhost:5555/health"

rebuild:
	@echo "Rebuilding Docker images..."
	docker-compose down
	docker-compose up -d --build
	@echo ""
	@echo "Waiting for services to initialize..."
	@sleep 10
	@echo ""
	@echo "Services rebuilt and started!"
	@echo "Frontend: http://localhost:5173"
	@echo "Backend: http://localhost:5555"
	@echo "Database: localhost:5432"

down:
	@echo "Stopping all services..."
	docker-compose down
	@echo "Services stopped!"

logs-front:
	@echo "Showing frontend logs..."
	docker-compose logs -f frontend

logs-back:
	@echo "Showing backend logs..."
	docker-compose logs -f backend

db-status:
	@echo "Checking database connection..."
	@docker-compose exec -T postgres psql -U postgres -d attendance_mvp -c "SELECT version();"
	@echo ""
	@echo "Listing tables..."
	@docker-compose exec -T postgres psql -U postgres -d attendance_mvp -c "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY table_name;"

db-reset:
	@echo "Resetting database..."
	@docker-compose down -v
	@echo "Removed database volume"
	@echo "Starting services again..."
	docker-compose up -d
	@echo ""
	@echo "Waiting for database to initialize..."
	@sleep 8
	@echo ""
	@echo "Database schema applied! Checking status..."
	@make db-status
