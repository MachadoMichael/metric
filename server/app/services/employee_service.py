from uuid import UUID

from psycopg import Connection
from psycopg.rows import dict_row

from app.repositories.employee_repository import EmployeeRepository


class EmployeeService:
    def __init__(self, repository: EmployeeRepository | None = None) -> None:
        self._repository = repository or EmployeeRepository()

    def create_employee(self, conn: Connection, payload: dict):
        with conn.cursor() as cur:
            return self._repository.create_employee(cur, payload)

    def list_employees(self, conn: Connection):
        with conn.cursor(row_factory=dict_row) as cur:
            return self._repository.list_employees(cur)

    def get_employee(self, conn: Connection, employee_id: UUID):
        with conn.cursor(row_factory=dict_row) as cur:
            return self._repository.get_employee(cur, employee_id)

    def update_employee(self, conn: Connection, employee_id: UUID, payload: dict):
        with conn.cursor() as cur:
            params = {"employee_id": employee_id, **payload}
            return self._repository.update_employee(cur, params)

    def delete_employee(self, conn: Connection, employee_id: UUID):
        with conn.cursor() as cur:
            return self._repository.delete_employee(cur, employee_id)
