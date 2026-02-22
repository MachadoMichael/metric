import { useEffect, useMemo, useState } from "react";
import { ticketService, employeeService } from "../services";

function AssignEmployeePage() {
  const [tickets, setTickets] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedTicketId, setSelectedTicketId] = useState("");
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
  const [message, setMessage] = useState(null);

  const openTickets = useMemo(
    () =>
      tickets.filter(
        (ticket) =>
          ticket.status === "OPEN" ||
          ticket.status === "IN_PROGRESS" ||
          ticket.status === "WAITING"
      ),
    [tickets]
  );

  const selectedTicket = useMemo(
    () => openTickets.find((t) => t.id === selectedTicketId),
    [openTickets, selectedTicketId]
  );

  const currentAssignments = useMemo(() => {
    if (!selectedTicket || !selectedTicket.assignments) {
      return [];
    }
    return selectedTicket.assignments.filter((a) => !a.unassigned_at);
  }, [selectedTicket]);

  const loadTickets = async () => {
    try {
      const rows = await ticketService.list();
      setTickets(Array.isArray(rows) ? rows : []);
      setMessage(null);
    } catch (err) {
      setMessage(`Error loading tickets: ${err.message}`);
    }
  };

  const loadEmployees = async () => {
    try {
      const rows = await employeeService.list();
      setEmployees(Array.isArray(rows) ? rows : []);
    } catch (err) {
      setMessage(`Error loading employees: ${err.message}`);
    }
  };

  useEffect(() => {
    loadTickets();
    loadEmployees();
  }, []);

  const assignEmployee = async () => {
    if (!selectedTicketId || !selectedEmployeeId) {
      setMessage("Please select both a ticket and an employee");
      return;
    }

    try {
      await ticketService.assign(selectedTicketId, selectedEmployeeId);
      setMessage("Employee assigned successfully!");
      setSelectedEmployeeId("");
      await loadTickets();
    } catch (err) {
      setMessage(`Error assigning employee: ${err.message}`);
    }
  };

  const unassignEmployee = async (employeeId) => {
    if (!selectedTicketId) return;

    try {
      await ticketService.unassign(selectedTicketId, employeeId);
      setMessage("Employee unassigned successfully!");
      await loadTickets();
    } catch (err) {
      setMessage(`Error unassigning employee: ${err.message}`);
    }
  };

  const getEmployeeName = (employeeId) => {
    const emp = employees.find((e) => e.id === employeeId);
    return emp ? emp.name : "Unknown";
  };

  const getStatusBadgeClass = (status) => {
    return `status status-${status.toLowerCase()}`;
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Assign Employees to Tickets</h2>
        <button type="button" onClick={loadTickets} className="secondary">
          Refresh Tickets
        </button>
      </div>

      {message && (
        <div className={`message ${message.includes("Error") ? "error" : "success"}`}>
          {message}
        </div>
      )}

      <div className="assign-container">
        <div className="assign-section">
          <h3>Open Tickets</h3>
          <div className="ticket-selector">
            <select
              value={selectedTicketId}
              onChange={(e) => {
                setSelectedTicketId(e.target.value);
                setMessage(null);
              }}
              className="form-control"
            >
              <option value="">-- Select a ticket --</option>
              {openTickets.map((ticket) => (
                <option key={ticket.id} value={ticket.id}>
                  [{ticket.type}] {ticket.title} ({ticket.status})
                </option>
              ))}
            </select>
          </div>

          {openTickets.length === 0 && (
            <p className="empty-state">No open tickets available</p>
          )}
        </div>

        {selectedTicket && (
          <div className="assign-section ticket-details">
            <h3>Ticket Details</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <label>Title</label>
                <p>{selectedTicket.title}</p>
              </div>
              <div className="detail-item">
                <label>Type</label>
                <p>{selectedTicket.type}</p>
              </div>
              <div className="detail-item">
                <label>Status</label>
                <p>
                  <span className={getStatusBadgeClass(selectedTicket.status)}>
                    {selectedTicket.status}
                  </span>
                </p>
              </div>
              <div className="detail-item">
                <label>Created</label>
                <p>{new Date(selectedTicket.created_at).toLocaleDateString()}</p>
              </div>
              <div className="detail-item full-width">
                <label>Description</label>
                <p>{selectedTicket.description}</p>
              </div>
            </div>

            <div className="assignment-section">
              <h4>Current Assignments</h4>
              {currentAssignments.length > 0 ? (
                <div className="assignments-list">
                  {currentAssignments.map((assignment) => (
                    <div key={assignment.id} className="assignment-item">
                      <div className="assignment-info">
                        <span className="employee-name">
                          {getEmployeeName(assignment.employee_id)}
                        </span>
                        <span className="assignment-date">
                          Since {new Date(assignment.assigned_at).toLocaleDateString()}
                        </span>
                      </div>
                      <button
                        onClick={() => unassignEmployee(assignment.employee_id)}
                        className="secondary small"
                      >
                        Unassign
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="empty-assignment">No employees assigned yet</p>
              )}
            </div>
          </div>
        )}

        <div className="assign-section">
          <h3>Assign Employee</h3>
          <div className="employee-selector">
            <select
              value={selectedEmployeeId}
              onChange={(e) => setSelectedEmployeeId(e.target.value)}
              className="form-control"
              disabled={!selectedTicketId}
            >
              <option value="">-- Select an employee --</option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.name}
                  {!employee.active && " (Inactive)"}
                </option>
              ))}
            </select>
            <button
              onClick={assignEmployee}
              disabled={!selectedTicketId || !selectedEmployeeId}
              className="primary"
            >
              Assign Employee
            </button>
          </div>

          {employees.length === 0 && (
            <p className="empty-state">No employees available</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default AssignEmployeePage;
