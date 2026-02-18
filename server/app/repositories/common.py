from typing import Any, Iterable, Mapping

from psycopg import Cursor

from app.db.sql_loader import load_sql


def execute_sql(
    cur: Cursor, sql_path: str, params: Mapping[str, Any] | None = None
) -> None:
    sql = load_sql(sql_path)
    cur.execute(sql, params or {})


def fetch_one(
    cur: Cursor, sql_path: str, params: Mapping[str, Any] | None = None
) -> Any:
    sql = load_sql(sql_path)
    cur.execute(sql, params or {})
    return cur.fetchone()


def fetch_all(
    cur: Cursor, sql_path: str, params: Mapping[str, Any] | None = None
) -> Iterable[Any]:
    sql = load_sql(sql_path)
    cur.execute(sql, params or {})
    return cur.fetchall()
