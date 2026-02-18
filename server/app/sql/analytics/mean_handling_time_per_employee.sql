SELECT
    ar.employee_id,
    AVG(t.finished_at - t.started_at) AS mean_handling_time
FROM attendance_report ar
JOIN ticket t ON t.id = ar.ticket_id
WHERE t.status = 'COMPLETED'
  AND t.started_at IS NOT NULL
  AND t.finished_at IS NOT NULL
GROUP BY ar.employee_id
ORDER BY ar.employee_id;
