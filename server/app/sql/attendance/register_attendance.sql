INSERT INTO attendance_report (ticket_id, employee_id, description)
VALUES (%(ticket_id)s, %(employee_id)s, %(description)s)
RETURNING id;
