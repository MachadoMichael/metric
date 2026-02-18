from dataclasses import dataclass
from datetime import datetime
from typing import Optional
from uuid import UUID


@dataclass(frozen=True)
class Client:
    id: UUID
    name: str
    email: str
    created_at: datetime


@dataclass(frozen=True)
class Employee:
    id: UUID
    name: str
    email: str
    hired_at: datetime
    active: bool


@dataclass(frozen=True)
class Ticket:
    id: UUID
    client_id: UUID
    type: str
    status: str
    title: str
    description: str
    created_at: datetime
    started_at: Optional[datetime]
    finished_at: Optional[datetime]
    parent_ticket_id: Optional[UUID]


@dataclass(frozen=True)
class TicketAssignment:
    id: UUID
    ticket_id: UUID
    employee_id: UUID
    assigned_at: datetime
    unassigned_at: Optional[datetime]


@dataclass(frozen=True)
class AttendanceReport:
    id: UUID
    ticket_id: UUID
    employee_id: UUID
    description: str
    created_at: datetime


@dataclass(frozen=True)
class ServiceEvaluation:
    id: UUID
    ticket_id: UUID
    rating: int
    comment: Optional[str]
    evaluated_at: datetime
