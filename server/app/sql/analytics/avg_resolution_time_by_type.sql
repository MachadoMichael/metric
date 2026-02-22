SELECT
    t.type AS ticket_type,
    ROUND(AVG(EXTRACT(EPOCH FROM (t.finished_at - t.created_at)) / 3600.0)::numeric, 2) AS avg_duration
FROM ticket t
WHERE t.status = 'COMPLETED'
  AND t.finished_at IS NOT NULL
GROUP BY t.type
ORDER BY t.type;
