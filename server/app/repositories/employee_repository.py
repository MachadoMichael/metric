from typing import Any, Iterable, Mapping
from uuid import UUID

from psycopg import Cursor

from app.repositories.common import fetch_all, fetch_one


class EmployeeRepository:
    def create_employee(self, cur: Cursor, params: Mapping[str, Any]) -> UUID:
        row = fetch_one(cur, "employee/create_employee.sql", params)
        if row is None:
            raise RuntimeError("Employee creation failed")
        return row[0]

    def list_employees(self, cur: Cursor) -> Iterable[Any]:
        return fetch_all(cur, "employee/list_employees.sql")

    def get_employee(self, cur: Cursor, employee_id: UUID) -> Any:
        return fetch_one(cur, "employee/get_employee.sql", {"employee_id": employee_id})

    def update_employee(self, cur: Cursor, params: Mapping[str, Any]) -> UUID | None:
        row = fetch_one(cur, "employee/update_employee.sql", params)
        return row[0] if row else None

    def delete_employee(self, cur: Cursor, employee_id: UUID) -> UUID | None:
        row = fetch_one(
            cur, "employee/delete_employee.sql", {"employee_id": employee_id}
        )
        return row[0] if row else None
