from uuid import UUID

from psycopg import Connection

from app.repositories.evaluation_repository import EvaluationRepository


class NotFoundError(Exception):
    pass


class EvaluationService:
    def __init__(self, repository: EvaluationRepository | None = None) -> None:
        self._repository = repository or EvaluationRepository()

    def evaluate_ticket(
        self,
        conn: Connection,
        ticket_id: UUID,
        client_id: UUID,
        rating: int,
        comment: str | None,
    ) -> UUID:
        with conn.cursor() as cur:
            evaluation_id = self._repository.create_evaluation(
                cur,
                {
                    "ticket_id": ticket_id,
                    "client_id": client_id,
                    "rating": rating,
                    "comment": comment,
                },
            )
            if evaluation_id is None:
                raise NotFoundError("Ticket not found or client mismatch")
            return evaluation_id
