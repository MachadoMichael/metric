from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, Field


class CreateClientRequest(BaseModel):
    name: str
    email: str


class UpdateClientRequest(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None


class CreateEmployeeRequest(BaseModel):
    name: str
    email: str
    hired_at: Optional[datetime] = None


class UpdateEmployeeRequest(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    hired_at: Optional[datetime] = None
    active: Optional[bool] = None


class CreateTicketRequest(BaseModel):
    client_id: UUID
    type: int
    title: str
    description: str
    parent_ticket_id: Optional[UUID] = None


class AssignEmployeeRequest(BaseModel):
    employee_id: UUID


class CompleteTicketRequest(BaseModel):
    description: str = Field(..., min_length=1)


class CreateEvaluationRequest(BaseModel):
    client_id: UUID
    rating: int = Field(..., ge=1, le=5)
    comment: Optional[str] = None
