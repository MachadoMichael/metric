SELECT
    t.status,
    COUNT(t.id) AS ticket_count,
    ROUND(AVG(EXTRACT(EPOCH FROM (COALESCE(t.finished_at, NOW()) - t.created_at)) / 3600.0)::numeric, 2) AS avg_duration
FROM ticket t
GROUP BY t.status
ORDER BY t.status;
