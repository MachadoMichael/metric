UPDATE employee
SET name = COALESCE(%(name)s, name),
    email = COALESCE(%(email)s, email),
    hired_at = COALESCE(%(hired_at)s, hired_at),
    active = COALESCE(%(active)s, active)
WHERE id = %(employee_id)s
RETURNING id;
