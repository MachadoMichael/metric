SELECT 1
FROM ticket_assignment
WHERE ticket_id = %(ticket_id)s
  AND employee_id = %(employee_id)s
  AND unassigned_at IS NULL;
