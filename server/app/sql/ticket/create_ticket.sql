INSERT INTO ticket (client_id, type, status, title, description, parent_ticket_id)
VALUES (%(client_id)s, %(type)s, 'OPEN', %(title)s, %(description)s, %(parent_ticket_id)s)
RETURNING id;
