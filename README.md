# METRIC MVP (Docker Compose)

Run frontend, backend, and Postgres with one command using Docker Compose.

## Quickstart

```bash
cd /Users/michaelmachado/Workspace/PUC/MVP
docker compose up --build
```

## Services and Ports

- Frontend: http://localhost:5173
- Backend: http://127.0.0.1:5555
- Postgres: localhost:5432

## Database Initialization

On the first run, Postgres executes the SQL files from `server/app/sql/schema/`
inside the database container. This creates the schema and indexes.

If you need to re-run migrations, remove the volume and restart:

```bash
docker compose down -v
docker compose up --build
```
