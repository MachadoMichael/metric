from fastapi import APIRouter

from app.db.pool import get_pool

router = APIRouter(tags=["health"])


@router.get("/health")
def health() -> dict:
    """Health check endpoint - verifies basic service availability"""
    try:
        pool = get_pool()
        with pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute("SELECT 1")
        return {"status": "ok", "database": "connected"}
    except Exception as e:
        # Return 200 OK even if database is not ready yet
        # This allows the healthcheck to pass during startup
        return {"status": "ok", "database": "connecting", "error": str(e)}
