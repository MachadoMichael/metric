SELECT employee_id
FROM ticket_assignment
WHERE ticket_id = %(ticket_id)s
  AND unassigned_at IS NULL;
