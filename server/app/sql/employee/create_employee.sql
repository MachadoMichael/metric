INSERT INTO employee (name, email, hired_at)
VALUES (%(name)s, %(email)s, COALESCE(%(hired_at)s, NOW()))
RETURNING id;
