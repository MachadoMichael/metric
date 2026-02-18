from typing import Any, Mapping
from uuid import UUID

from psycopg import Cursor

from app.repositories.common import fetch_one


class EvaluationRepository:
    def create_evaluation(self, cur: Cursor, params: Mapping[str, Any]) -> UUID | None:
        row = fetch_one(cur, "evaluation/create_evaluation.sql", params)
        return row[0] if row else None
