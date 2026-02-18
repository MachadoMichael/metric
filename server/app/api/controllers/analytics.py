from fastapi import APIRouter
from psycopg.rows import dict_row

from app.db.pool import get_pool
from app.services.analytics_service import AnalyticsService

router = APIRouter(prefix="/analytics", tags=["analytics"])

_service = AnalyticsService()


@router.get("/avg-resolution-time")
def analytics_avg_resolution_time() -> list[dict]:
    with get_pool().connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:
            rows = _service.avg_resolution_time_by_type(cur)
            return [dict(row) for row in rows]


@router.get("/employee-productivity")
def analytics_employee_productivity(start_at: str, end_at: str) -> list[dict]:
    with get_pool().connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:
            rows = _service.employee_productivity(
                cur, {"start_at": start_at, "end_at": end_at}
            )
            return [dict(row) for row in rows]


@router.get("/mean-handling-time")
def analytics_mean_handling_time() -> list[dict]:
    with get_pool().connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:
            rows = _service.mean_handling_time_per_employee(cur)
            return [dict(row) for row in rows]


@router.get("/employee-specialization")
def analytics_employee_specialization() -> list[dict]:
    with get_pool().connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:
            rows = _service.employee_specialization(cur)
            return [dict(row) for row in rows]


@router.get("/client-satisfaction")
def analytics_client_satisfaction() -> list[dict]:
    with get_pool().connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:
            rows = _service.client_satisfaction_per_employee(cur)
            return [dict(row) for row in rows]


@router.get("/bottlenecks")
def analytics_bottlenecks() -> list[dict]:
    with get_pool().connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:
            rows = _service.bottleneck_detection(cur)
            return [dict(row) for row in rows]


@router.get("/ticket-lifecycle")
def analytics_ticket_lifecycle() -> list[dict]:
    with get_pool().connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:
            rows = _service.ticket_lifecycle_duration(cur)
            return [dict(row) for row in rows]
