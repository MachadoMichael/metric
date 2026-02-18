import os
from typing import Optional

from dotenv import load_dotenv
from psycopg_pool import ConnectionPool

load_dotenv()

_pool: Optional[ConnectionPool] = None


def init_pool() -> None:
    global _pool
    if _pool is not None:
        return
    dsn = os.getenv("DATABASE_URL")
    if not dsn:
        raise RuntimeError("DATABASE_URL is not set")
    _pool = ConnectionPool(conninfo=dsn, max_size=10, open=True)


def get_pool() -> ConnectionPool:
    if _pool is None:
        raise RuntimeError("Connection pool is not initialized")
    return _pool


def close_pool() -> None:
    global _pool
    if _pool is None:
        return
    _pool.close()
    _pool = None
