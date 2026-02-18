from uuid import UUID

from psycopg import Connection
from psycopg.rows import dict_row

from app.repositories.attendance_repository import AttendanceRepository
from app.repositories.client_repository import ClientRepository
from app.repositories.ticket_repository import TicketRepository


class NotFoundError(Exception):
    pass


class ValidationError(Exception):
    pass


_TICKET_TYPE_MAP = {
    1: "TECHNICAL",
    2: "FINANCIAL",
    3: "SUPPORT",
    4: "MAINTENANCE",
}


class TicketService:
    def __init__(
        self,
        ticket_repository: TicketRepository | None = None,
        attendance_repository: AttendanceRepository | None = None,
        client_repository: ClientRepository | None = None,
    ) -> None:
        self._ticket_repository = ticket_repository or TicketRepository()
        self._attendance_repository = attendance_repository or AttendanceRepository()
        self._client_repository = client_repository or ClientRepository()

    def list_tickets(self, conn: Connection):
        with conn.cursor(row_factory=dict_row) as cur:
            return self._ticket_repository.list_tickets(cur)

    def get_ticket(self, conn: Connection, ticket_id: UUID):
        with conn.cursor(row_factory=dict_row) as cur:
            return self._ticket_repository.get_ticket(cur, ticket_id)

    def create_ticket(self, conn: Connection, payload: dict) -> UUID:
        ticket_type = _TICKET_TYPE_MAP.get(payload.get("type"))
        if ticket_type is None:
            raise ValidationError("Invalid ticket type")
        with conn.cursor() as cur:
            client_id = payload.get("client_id")
            if not self._client_repository.exists_client(cur, client_id):
                raise NotFoundError("Client not found")
            parent_ticket_id = payload.get("parent_ticket_id")
            if parent_ticket_id is not None:
                if not self._ticket_repository.exists_ticket(cur, parent_ticket_id):
                    raise NotFoundError("Parent ticket not found")
            params = {**payload, "type": ticket_type}
            return self._ticket_repository.create_ticket(cur, params)

    def assign_employee(
        self, conn: Connection, ticket_id: UUID, employee_id: UUID
    ) -> UUID:
        with conn.cursor() as cur:
            return self._ticket_repository.assign_employee(
                cur, {"ticket_id": ticket_id, "employee_id": employee_id}
            )

    def unassign_employee(
        self, conn: Connection, ticket_id: UUID, employee_id: UUID
    ) -> UUID:
        with conn.cursor() as cur:
            return self._ticket_repository.unassign_employee(
                cur, {"ticket_id": ticket_id, "employee_id": employee_id}
            )

    def start_ticket(self, conn: Connection, ticket_id: UUID) -> None:
        with conn.cursor() as cur:
            self._ticket_repository.mark_in_progress(cur, {"ticket_id": ticket_id})

    def complete_ticket(
        self, conn: Connection, ticket_id: UUID, description: str
    ) -> UUID:
        with conn.transaction():
            with conn.cursor() as cur:
                assignments = list(
                    self._ticket_repository.list_active_assignments(cur, ticket_id)
                )
                if not assignments:
                    raise NotFoundError("Active assignment not found")
                if len(assignments) > 1:
                    raise ValidationError("Multiple active assignments found")
                employee_id = assignments[0][0]
                attendance_id = self._attendance_repository.register_attendance(
                    cur,
                    {
                        "ticket_id": ticket_id,
                        "employee_id": employee_id,
                        "description": description,
                    },
                )
                self._ticket_repository.mark_completed(cur, {"ticket_id": ticket_id})
                return attendance_id

    def list_completed_without_evaluation(self, conn: Connection):
        with conn.cursor(row_factory=dict_row) as cur:
            return self._ticket_repository.list_completed_without_evaluation(cur)
