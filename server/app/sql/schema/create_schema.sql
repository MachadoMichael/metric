CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TYPE ticket_type AS ENUM (
    'TECHNICAL',
    'FINANCIAL',
    'SUPPORT',
    'MAINTENANCE'
);

CREATE TYPE ticket_status AS ENUM (
    'OPEN',
    'IN_PROGRESS',
    'WAITING',
    'BLOCKED',
    'COMPLETED',
    'CANCELLED'
);

CREATE TABLE client (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE employee (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    hired_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE ticket (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    client_id UUID NOT NULL REFERENCES client(id) ON DELETE RESTRICT,
    type ticket_type NOT NULL,
    status ticket_status NOT NULL DEFAULT 'OPEN',
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    started_at TIMESTAMPTZ NULL,
    finished_at TIMESTAMPTZ NULL,
    parent_ticket_id UUID NULL REFERENCES ticket(id) ON DELETE RESTRICT,
    CONSTRAINT ticket_started_at_required
        CHECK (status <> 'IN_PROGRESS' OR started_at IS NOT NULL),
    CONSTRAINT ticket_finished_at_required
        CHECK (status <> 'COMPLETED' OR finished_at IS NOT NULL)
);

CREATE TABLE ticket_assignment (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ticket_id UUID NOT NULL REFERENCES ticket(id) ON DELETE RESTRICT,
    employee_id UUID NOT NULL REFERENCES employee(id) ON DELETE RESTRICT,
    assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    unassigned_at TIMESTAMPTZ NULL,
    CONSTRAINT ticket_assignment_unassigned_after
        CHECK (unassigned_at IS NULL OR unassigned_at >= assigned_at)
);

CREATE UNIQUE INDEX ticket_assignment_unique_active
    ON ticket_assignment(ticket_id, employee_id)
    WHERE unassigned_at IS NULL;

CREATE TABLE attendance_report (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ticket_id UUID NOT NULL REFERENCES ticket(id) ON DELETE RESTRICT,
    employee_id UUID NOT NULL REFERENCES employee(id) ON DELETE RESTRICT,
    description TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT attendance_unique_per_employee_ticket
        UNIQUE (ticket_id, employee_id)
);

CREATE TABLE service_evaluation (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ticket_id UUID NOT NULL UNIQUE REFERENCES ticket(id) ON DELETE RESTRICT,
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT NULL,
    evaluated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
