from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.controllers.analytics import router as analytics_router
from app.api.controllers.clients import router as clients_router
from app.api.controllers.employees import router as employees_router
from app.api.controllers.health import router as health_router
from app.api.controllers.tickets import router as tickets_router
from app.db.pool import close_pool, init_pool


def create_app() -> FastAPI:
    app = FastAPI(
        title="METRIC ( Management Engine for Tickets, Reports, Insights & Control )",
        description="Management engine for tickets, reports, insights, and control.",
        version="0.1.0",
        openapi_tags=[
            {"name": "health", "description": "Service health check."},
            {"name": "clients", "description": "Client operations."},
            {"name": "employees", "description": "Employee operations."},
            {"name": "tickets", "description": "Ticket workflow."},
            {"name": "analytics", "description": "Analytical queries."},
        ],
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=[
            "http://localhost:5173",
            "http://127.0.0.1:5173",
        ],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.on_event("startup")
    def _startup() -> None:
        init_pool()

    @app.on_event("shutdown")
    def _shutdown() -> None:
        close_pool()

    app.include_router(health_router)
    app.include_router(clients_router)
    app.include_router(employees_router)
    app.include_router(tickets_router)
    app.include_router(analytics_router)
    return app


app = create_app()
