# METRIC ( Management Engine for Tickets, Reports, Insights & Control ) - Server

Database-centered MVP for studying relational modeling, transactional consistency, and analytical SQL.

## Requirements

- Python 3.12+
- PostgreSQL 14+ (with pgcrypto extension available)

## Project Structure

- `app/` FastAPI app, services, repositories, domain dataclasses
- `app/api/controllers/` domain controllers (endpoints live here)
- `app/api/dtos/` request DTOs used by controllers
- `app/sql/` SQL files (schema and repository queries)
- `scripts/` tiny runner/harness scripts

## Setup

Create a virtual environment and install dependencies:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### Postgres via Docker

If Postgres is already running in a container, create the database and apply the schema from your host or inside the container.

Create the database inside the container:

```bash
docker exec -it postgres psql -U postgres -c "CREATE DATABASE attendance_mvp;"
```

Option A: expose port 5432 and run psql from host:

```bash
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/attendance_mvp
psql "$DATABASE_URL" -f app/sql/schema/create_schema.sql
psql "$DATABASE_URL" -f app/sql/schema/create_indexes.sql
```

Option B: run psql inside the container:

```bash
docker cp app/sql postgres:/tmp/sql
docker exec -it postgres psql -U postgres -d attendance_mvp -f /tmp/sql/schema/create_schema.sql
docker exec -it postgres psql -U postgres -d attendance_mvp -f /tmp/sql/schema/create_indexes.sql
```

Create a `.env` file (see `.env.example`) and set `DATABASE_URL`.

Apply the schema:

```bash
psql "$DATABASE_URL" -f app/sql/schema/create_schema.sql
```

Optional: add indexes (for performance comparison):

```bash
psql "$DATABASE_URL" -f app/sql/schema/create_indexes.sql
```

Run the API:

```bash
uvicorn app.main:app --reload --port 5555
```

Swagger UI is available at `/docs` and OpenAPI JSON at `/openapi.json`.

## Tiny Smoke Runner

This script validates a DB connection and lists tables.

```bash
python3 scripts/smoke.py
```

## Notes

- All data access uses raw SQL in `app/sql/`.
- Ticket completion is transactional and atomic.
- Analytics endpoints are under `/analytics/*`.
- Clients and employees expose full CRUD endpoints.