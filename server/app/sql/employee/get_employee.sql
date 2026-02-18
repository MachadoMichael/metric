SELECT id, name, email, hired_at, active
FROM employee
WHERE id = %(employee_id)s;
