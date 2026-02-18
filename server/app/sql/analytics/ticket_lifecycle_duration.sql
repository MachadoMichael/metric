SELECT
    t.id AS ticket_id,
    t.created_at,
    t.finished_at,
    (t.finished_at - t.created_at) AS lifecycle_duration
FROM ticket t
WHERE t.status = 'COMPLETED'
  AND t.finished_at IS NOT NULL
ORDER BY t.id;
