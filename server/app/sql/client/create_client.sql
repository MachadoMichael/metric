INSERT INTO client (name, email)
VALUES (%(name)s, %(email)s)
RETURNING id;
