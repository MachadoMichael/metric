SELECT
    e.id AS employee_id,
    e.name AS employee_name,
    ROUND(AVG(se.rating)::numeric, 2) AS avg_rating,
    COUNT(se.id) AS evaluations
FROM service_evaluation se
JOIN ticket t ON t.id = se.ticket_id
JOIN attendance_report ar ON ar.ticket_id = t.id
JOIN employee e ON e.id = ar.employee_id
GROUP BY e.id, e.name
ORDER BY avg_rating DESC NULLS LAST;
