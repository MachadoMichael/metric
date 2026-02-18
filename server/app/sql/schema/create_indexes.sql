CREATE INDEX ticket_created_at_idx ON ticket(created_at);
CREATE INDEX ticket_type_idx ON ticket(type);
CREATE INDEX ticket_status_idx ON ticket(status);
CREATE INDEX ticket_assignment_employee_idx ON ticket_assignment(employee_id);
CREATE INDEX attendance_report_ticket_idx ON attendance_report(ticket_id);
CREATE INDEX service_evaluation_ticket_idx ON service_evaluation(ticket_id);
