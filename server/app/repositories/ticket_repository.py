from typing import Any, Iterable, Mapping
from uuid import UUID

from psycopg import Cursor

from app.repositories.common import execute_sql, fetch_all, fetch_one


class TicketRepository:
    def create_ticket(self, cur: Cursor, params: Mapping[str, Any]) -> UUID:
        row = fetch_one(cur, "ticket/create_ticket.sql", params)
        if row is None:
            raise RuntimeError("Ticket creation failed")
        return row[0]

    def list_tickets(self, cur: Cursor) -> Iterable[Any]:
        return fetch_all(cur, "ticket/list_tickets_with_assignments.sql")

    def get_ticket(self, cur: Cursor, ticket_id: UUID) -> Any:
        return fetch_one(
            cur, "ticket/get_ticket_with_assignments.sql", {"ticket_id": ticket_id}
        )

    def exists_ticket(self, cur: Cursor, ticket_id: UUID) -> bool:
        row = fetch_one(cur, "ticket/exists_ticket.sql", {"ticket_id": ticket_id})
        return row is not None

    def assign_employee(self, cur: Cursor, params: Mapping[str, Any]) -> UUID:
        row = fetch_one(cur, "ticket/assign_employee.sql", params)
        if row is None:
            raise RuntimeError("Assignment failed")
        return row[0]

    def unassign_employee(self, cur: Cursor, params: Mapping[str, Any]) -> UUID:
        row = fetch_one(cur, "ticket/unassign_employee.sql", params)
        if row is None:
            raise RuntimeError("Unassignment failed")
        return row[0]

    def list_active_assignments(self, cur: Cursor, ticket_id: UUID) -> Iterable[Any]:
        return fetch_all(
            cur, "ticket/list_active_assignments.sql", {"ticket_id": ticket_id}
        )

    def ensure_active_assignment(self, cur: Cursor, params: Mapping[str, Any]) -> None:
        row = fetch_one(cur, "ticket/ensure_assignment.sql", params)
        if row is None:
            raise RuntimeError("Active assignment not found")

    def mark_in_progress(self, cur: Cursor, params: Mapping[str, Any]) -> None:
        execute_sql(cur, "ticket/update_status_in_progress.sql", params)

    def mark_completed(self, cur: Cursor, params: Mapping[str, Any]) -> None:
        execute_sql(cur, "ticket/complete_ticket.sql", params)

    def list_completed_without_evaluation(self, cur: Cursor) -> Iterable[Any]:
        return fetch_all(cur, "ticket/list_completed_without_evaluation.sql")
