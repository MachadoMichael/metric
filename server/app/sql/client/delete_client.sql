DELETE FROM client
WHERE id = %(client_id)s
RETURNING id;
