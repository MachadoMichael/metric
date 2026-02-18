INSERT INTO service_evaluation (ticket_id, rating, comment)
SELECT t.id, %(rating)s, %(comment)s
FROM ticket t
WHERE t.id = %(ticket_id)s
  AND t.client_id = %(client_id)s
  AND t.status = 'COMPLETED'
RETURNING id;
