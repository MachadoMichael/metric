SELECT
    t.type,
    CONCAT(ROUND(AVG(EXTRACT(EPOCH FROM (t.finished_at - t.created_at)) / 60.0))::int, ' minutes')
        AS avg_resolution_time
FROM ticket t
WHERE t.status = 'COMPLETED'
  AND t.finished_at IS NOT NULL
GROUP BY t.type
ORDER BY t.type;
