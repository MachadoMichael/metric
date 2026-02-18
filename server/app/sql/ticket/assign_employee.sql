INSERT INTO ticket_assignment (ticket_id, employee_id)
VALUES (%(ticket_id)s, %(employee_id)s)
RETURNING id;
