SELECT
    ar.employee_id,
    AVG(se.rating) AS avg_rating,
    COUNT(se.id) AS evaluations
FROM service_evaluation se
JOIN ticket t ON t.id = se.ticket_id
JOIN attendance_report ar ON ar.ticket_id = t.id
GROUP BY ar.employee_id
ORDER BY avg_rating DESC NULLS LAST;
