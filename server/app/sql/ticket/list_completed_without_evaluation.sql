SELECT t.id,
       t.client_id,
       t.type,
       t.status,
       t.title,
       t.description,
       t.created_at,
       t.started_at,
       t.finished_at,
       t.parent_ticket_id
FROM ticket t
LEFT JOIN service_evaluation se ON se.ticket_id = t.id
WHERE t.status = 'COMPLETED'
  AND se.id IS NULL
ORDER BY t.finished_at DESC;
