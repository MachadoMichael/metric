WITH completed AS (
    SELECT
        ar.employee_id,
        t.type,
        COUNT(*) AS completed_count
    FROM attendance_report ar
    JOIN ticket t ON t.id = ar.ticket_id
    WHERE t.status = 'COMPLETED'
    GROUP BY ar.employee_id, t.type
), ranked AS (
    SELECT
        employee_id,
        type,
        completed_count,
        ROW_NUMBER() OVER (PARTITION BY employee_id ORDER BY completed_count DESC, type) AS rn
    FROM completed
)
SELECT employee_id, type AS best_ticket_type, completed_count
FROM ranked
WHERE rn = 1
ORDER BY employee_id;
