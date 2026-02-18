from uuid import UUID

from fastapi import APIRouter, HTTPException

from app.api.dtos.requests import CreateClientRequest, UpdateClientRequest
from app.db.pool import get_pool
from app.services.client_service import ClientService

router = APIRouter(prefix="/clients", tags=["clients"])

_service = ClientService()


@router.post("")
def create_client_endpoint(payload: CreateClientRequest) -> dict:
    with get_pool().connection() as conn:
        client_id = _service.create_client(conn, payload.model_dump())
        conn.commit()
        return {"id": client_id}


@router.get("")
def list_clients_endpoint() -> list[dict]:
    with get_pool().connection() as conn:
        rows = _service.list_clients(conn)
        return [dict(row) for row in rows]


@router.get("/{client_id}")
def get_client_endpoint(client_id: UUID) -> dict:
    with get_pool().connection() as conn:
        row = _service.get_client(conn, client_id)
        if row is None:
            raise HTTPException(status_code=404, detail="Client not found")
        return dict(row)


@router.put("/{client_id}")
def update_client_endpoint(client_id: UUID, payload: UpdateClientRequest) -> dict:
    with get_pool().connection() as conn:
        updated_id = _service.update_client(conn, client_id, payload.model_dump())
        if updated_id is None:
            raise HTTPException(status_code=404, detail="Client not found")
        conn.commit()
        return {"id": updated_id}


@router.delete("/{client_id}")
def delete_client_endpoint(client_id: UUID) -> dict:
    with get_pool().connection() as conn:
        deleted_id = _service.delete_client(conn, client_id)
        if deleted_id is None:
            raise HTTPException(status_code=404, detail="Client not found")
        conn.commit()
        return {"id": deleted_id}
