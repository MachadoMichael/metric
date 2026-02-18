UPDATE ticket
SET status = 'COMPLETED',
    finished_at = NOW()
WHERE id = %(ticket_id)s
  AND EXISTS (
      SELECT 1
      FROM attendance_report ar
      WHERE ar.ticket_id = ticket.id
  );
