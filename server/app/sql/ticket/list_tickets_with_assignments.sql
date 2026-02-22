SELECT
    t.id,
    t.client_id,
    t.type,
    t.status,
    t.title,
    t.description,
    t.created_at,
    t.started_at,
    t.finished_at,
    t.parent_ticket_id,
    COALESCE(
        json_agg(
            json_build_object(
                'id', ta.id,
                'employee_id', ta.employee_id,
                'assigned_at', ta.assigned_at,
                'unassigned_at', ta.unassigned_at
            ) ORDER BY ta.assigned_at
        ) FILTER (WHERE ta.id IS NOT NULL),
        '[]'::json
    ) as assignments
FROM ticket t
LEFT JOIN ticket_assignment ta ON t.id = ta.ticket_id
GROUP BY t.id, t.client_id, t.type, t.status, t.title, t.description,
         t.created_at, t.started_at, t.finished_at, t.parent_ticket_id
ORDER BY t.created_at DESC;
