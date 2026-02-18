SELECT
    ar.employee_id,
    COUNT(DISTINCT ar.ticket_id) AS tickets_completed,
    EXTRACT(EPOCH FROM (%(end_at)s::timestamptz - %(start_at)s::timestamptz)) / 86400.0
        AS window_days,
    COUNT(DISTINCT ar.ticket_id)
        / NULLIF(EXTRACT(EPOCH FROM (%(end_at)s::timestamptz - %(start_at)s::timestamptz)) / 86400.0, 0)
        AS tickets_per_day
FROM attendance_report ar
JOIN ticket t ON t.id = ar.ticket_id
WHERE t.status = 'COMPLETED'
  AND ar.created_at >= %(start_at)s
  AND ar.created_at < %(end_at)s
GROUP BY ar.employee_id
ORDER BY tickets_completed DESC;
