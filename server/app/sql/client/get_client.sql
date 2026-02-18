SELECT id, name, email, created_at
FROM client
WHERE id = %(client_id)s;
