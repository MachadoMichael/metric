from typing import Any, Mapping
from uuid import UUID

from psycopg import Cursor

from app.repositories.common import fetch_one


class AttendanceRepository:
    def register_attendance(self, cur: Cursor, params: Mapping[str, Any]) -> UUID:
        row = fetch_one(cur, "attendance/register_attendance.sql", params)
        if row is None:
            raise RuntimeError("Attendance report creation failed")
        return row[0]
