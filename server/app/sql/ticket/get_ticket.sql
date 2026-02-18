SELECT id, client_id, type, status, title, description, created_at, started_at, finished_at, parent_ticket_id
FROM ticket
WHERE id = %(ticket_id)s;
