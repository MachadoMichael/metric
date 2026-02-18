UPDATE ticket_assignment
SET unassigned_at = NOW()
WHERE ticket_id = %(ticket_id)s
  AND employee_id = %(employee_id)s
  AND unassigned_at IS NULL
RETURNING id;
