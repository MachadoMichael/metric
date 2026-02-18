UPDATE ticket
SET status = 'IN_PROGRESS',
    started_at = COALESCE(started_at, NOW())
WHERE id = %(ticket_id)s;
