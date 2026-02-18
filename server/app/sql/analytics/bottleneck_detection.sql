SELECT
    t.id AS blocked_ticket_id,
    t.parent_ticket_id AS blocking_ticket_id,
    t.status AS blocked_status,
    bt.status AS blocking_status
FROM ticket t
JOIN ticket bt ON bt.id = t.parent_ticket_id
WHERE t.status = 'BLOCKED'
  AND bt.status <> 'COMPLETED'
ORDER BY t.id;
