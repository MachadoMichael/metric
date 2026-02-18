from uuid import UUID

from fastapi import APIRouter, HTTPException

from app.api.dtos.requests import CreateEmployeeRequest, UpdateEmployeeRequest
from app.db.pool import get_pool
from app.services.employee_service import EmployeeService

router = APIRouter(prefix="/employees", tags=["employees"])

_service = EmployeeService()


@router.post("")
def create_employee_endpoint(payload: CreateEmployeeRequest) -> dict:
    with get_pool().connection() as conn:
        employee_id = _service.create_employee(conn, payload.model_dump())
        conn.commit()
        return {"id": employee_id}


@router.get("")
def list_employees_endpoint() -> list[dict]:
    with get_pool().connection() as conn:
        rows = _service.list_employees(conn)
        return [dict(row) for row in rows]


@router.get("/{employee_id}")
def get_employee_endpoint(employee_id: UUID) -> dict:
    with get_pool().connection() as conn:
        row = _service.get_employee(conn, employee_id)
        if row is None:
            raise HTTPException(status_code=404, detail="Employee not found")
        return dict(row)


@router.put("/{employee_id}")
def update_employee_endpoint(employee_id: UUID, payload: UpdateEmployeeRequest) -> dict:
    with get_pool().connection() as conn:
        updated_id = _service.update_employee(conn, employee_id, payload.model_dump())
        if updated_id is None:
            raise HTTPException(status_code=404, detail="Employee not found")
        conn.commit()
        return {"id": updated_id}


@router.delete("/{employee_id}")
def delete_employee_endpoint(employee_id: UUID) -> dict:
    with get_pool().connection() as conn:
        deleted_id = _service.delete_employee(conn, employee_id)
        if deleted_id is None:
            raise HTTPException(status_code=404, detail="Employee not found")
        conn.commit()
        return {"id": deleted_id}
