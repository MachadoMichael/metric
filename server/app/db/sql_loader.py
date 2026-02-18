from functools import lru_cache
from pathlib import Path

_SQL_ROOT = Path(__file__).resolve().parents[1] / "sql"


@lru_cache(maxsize=128)
def load_sql(relative_path: str) -> str:
    sql_path = _SQL_ROOT / relative_path
    if not sql_path.exists():
        raise FileNotFoundError(f"SQL file not found: {sql_path}")
    return sql_path.read_text(encoding="utf-8")
