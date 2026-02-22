from uuid import UUID

from fastapi import APIRouter, HTTPException
from psycopg import Error

from app.api.dtos.requests import (
    AssignEmployeeRequest,
    CompleteTicketRequest,
    CreateEvaluationRequest,
    CreateTicketRequest,
)
from app.db.pool import get_pool
from app.services.evaluation_service import EvaluationService
from app.services.evaluation_service import NotFoundError as EvaluationNotFoundError
from app.services.ticket_service import NotFoundError, TicketService, ValidationError

router = APIRouter(prefix="/tickets", tags=["tickets"])

_ticket_service = TicketService()
_evaluation_service = EvaluationService()


@router.post("")
def create_ticket_endpoint(payload: CreateTicketRequest) -> dict:
    with get_pool().connection() as conn:
        try:
            ticket_id = _ticket_service.create_ticket(conn, payload.model_dump())
            conn.commit()
            return {"id": ticket_id}
        except NotFoundError as exc:
            raise HTTPException(status_code=404, detail=str(exc))
        except ValidationError as exc:
            raise HTTPException(status_code=400, detail=str(exc))


@router.get("")
def list_tickets_endpoint() -> list[dict]:
    with get_pool().connection() as conn:
        rows = _ticket_service.list_tickets(conn)
        return [dict(row) for row in rows]


@router.get("/completed-without-evaluation")
def list_completed_without_evaluation() -> list[dict]:
    with get_pool().connection() as conn:
        rows = _ticket_service.list_completed_without_evaluation(conn)
        return [dict(row) for row in rows]


@router.get("/{ticket_id}")
def get_ticket_endpoint(ticket_id: UUID) -> dict:
    with get_pool().connection() as conn:
        row = _ticket_service.get_ticket(conn, ticket_id)
        if row is None:
            raise HTTPException(status_code=404, detail="Ticket not found")
        return dict(row)


@router.post("/{ticket_id}/assign")
def assign_employee_endpoint(ticket_id: UUID, payload: AssignEmployeeRequest) -> dict:
    with get_pool().connection() as conn:
        assignment_id = _ticket_service.assign_employee(
            conn, ticket_id, payload.employee_id
        )
        conn.commit()
        return {"id": assignment_id}


@router.post("/{ticket_id}/unassign")
def unassign_employee_endpoint(ticket_id: UUID, payload: AssignEmployeeRequest) -> dict:
    with get_pool().connection() as conn:
        assignment_id = _ticket_service.unassign_employee(
            conn, ticket_id, payload.employee_id
        )
        conn.commit()
        return {"id": assignment_id}


@router.post("/{ticket_id}/start")
def start_ticket_endpoint(ticket_id: UUID) -> dict:
    with get_pool().connection() as conn:
        _ticket_service.start_ticket(conn, ticket_id)
        conn.commit()
        return {"status": "IN_PROGRESS"}


@router.post("/{ticket_id}/complete")
def complete_ticket_endpoint(ticket_id: UUID, payload: CompleteTicketRequest) -> dict:
    with get_pool().connection() as conn:
        try:
            attendance_id = _ticket_service.complete_ticket(
                conn, ticket_id, payload.description
            )
            conn.commit()
            return {"attendance_id": attendance_id}
        except NotFoundError as exc:
            raise HTTPException(status_code=404, detail=str(exc))
        except ValidationError as exc:
            raise HTTPException(status_code=400, detail=str(exc))
        except Error as exc:
            conn.rollback()
            raise HTTPException(status_code=400, detail=str(exc))


@router.post("/{ticket_id}/evaluation")
def create_evaluation_endpoint(
    ticket_id: UUID, payload: CreateEvaluationRequest
) -> dict:
    with get_pool().connection() as conn:
        try:
            evaluation_id = _evaluation_service.evaluate_ticket(
                conn, ticket_id, payload.client_id, payload.rating, payload.comment
            )
            conn.commit()
            return {"id": evaluation_id}
        except EvaluationNotFoundError as exc:
            raise HTTPException(status_code=404, detail=str(exc))
        except Error as exc:
            conn.rollback()
            raise HTTPException(status_code=400, detail=str(exc))
