UPDATE client
SET name = COALESCE(%(name)s, name),
    email = COALESCE(%(email)s, email)
WHERE id = %(client_id)s
RETURNING id;
