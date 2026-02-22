SELECT
    e.id AS employee_id,
    e.name AS employee_name,
    ROUND(AVG(EXTRACT(EPOCH FROM (t.finished_at - t.started_at)) / 3600.0)::numeric, 2) AS avg_handling_time
FROM attendance_report ar
JOIN ticket t ON t.id = ar.ticket_id
JOIN employee e ON e.id = ar.employee_id
WHERE t.status = 'COMPLETED'
  AND t.started_at IS NOT NULL
  AND t.finished_at IS NOT NULL
GROUP BY e.id, e.name
ORDER BY avg_handling_time DESC;
