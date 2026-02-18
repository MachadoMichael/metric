DELETE FROM employee
WHERE id = %(employee_id)s
RETURNING id;
