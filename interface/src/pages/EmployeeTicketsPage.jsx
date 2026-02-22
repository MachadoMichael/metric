import { useEffect, useMemo, useState } from "react";
import { ticketService, employeeService } from "../services";

function EmployeeTicketsPage() {
  const [tickets, setTickets] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("");
  const [activeTicketId, setActiveTicketId] = useState(null);
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState(null);
  const [expandedTicketId, setExpandedTicketId] = useState(null);

  // Filter tickets assigned to the selected employee
  const myAssignments = useMemo(() => {
    if (!selectedEmployeeId) return [];
    return tickets.filter((ticket) => {
      if (!ticket.assignments) return false;

      // Check if employee has an active assignment (not unassigned)
      const hasActiveAssignment = ticket.assignments.some(
        (assignment) =>
          assignment.employee_id === selectedEmployeeId &&
          !assignment.unassigned_at,
      );

      return hasActiveAssignment;
    });
  }, [tickets, selectedEmployeeId]);

  const openTickets = useMemo(
    () => myAssignments.filter((ticket) => ticket.status === "OPEN"),
    [myAssignments],
  );

  const inProgressTickets = useMemo(
    () => myAssignments.filter((ticket) => ticket.status === "IN_PROGRESS"),
    [myAssignments],
  );

  const waitingTickets = useMemo(
    () => myAssignments.filter((ticket) => ticket.status === "WAITING"),
    [myAssignments],
  );

  const loadTickets = async () => {
    try {
      const rows = await ticketService.list();
      setTickets(Array.isArray(rows) ? rows : []);
      setMessage(null);
    } catch (err) {
      setMessage(`Erro ao carregar tickets: ${err.message}`);
    }
  };

  const loadEmployees = async () => {
    try {
      const rows = await employeeService.list();
      setEmployees(Array.isArray(rows) ? rows : []);
    } catch (err) {
      setMessage(`Erro ao carregar funcionários: ${err.message}`);
    }
  };

  useEffect(() => {
    loadTickets();
    loadEmployees();
  }, []);

  const startTicket = async (ticketId) => {
    try {
      await ticketService.start(ticketId);
      setMessage("✅ Ticket iniciado com sucesso!");
      await loadTickets();
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage(`❌ Erro ao iniciar ticket: ${err.message}`);
    }
  };

  const openCompleteModal = (ticketId) => {
    setActiveTicketId(ticketId);
    setDescription("");
    setMessage(null);
  };

  const completeTicket = async (e) => {
    e.preventDefault();

    if (!description.trim()) {
      setMessage("⚠️ Por favor, insira uma descrição do trabalho realizado");
      return;
    }

    try {
      await ticketService.complete(activeTicketId, description);
      setMessage("✅ Ticket concluído com sucesso!");
      setDescription("");
      setActiveTicketId(null);
      await loadTickets();
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage(`❌ Erro ao concluir ticket: ${err.message}`);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      OPEN: "#3b82f6",
      IN_PROGRESS: "#f59e0b",
      WAITING: "#ef4444",
      BLOCKED: "#8b5cf6",
      COMPLETED: "#10b981",
      CANCELLED: "#6b7280",
    };
    return colors[status] || "#6b7280";
  };

  const selectedEmployee = employees.find((e) => e.id === selectedEmployeeId);

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Meus Tickets - Painel do Funcionário</h2>
        <button type="button" onClick={loadTickets} className="secondary">
          🔄 Atualizar
        </button>
      </div>

      {message && (
        <div
          className={`message ${message.includes("❌") || message.includes("⚠️") ? "error" : "success"}`}
        >
          {message}
        </div>
      )}

      <div className="employee-selector-section">
        <label htmlFor="employee-select">Selecione o funcionário:</label>
        <select
          id="employee-select"
          value={selectedEmployeeId}
          onChange={(e) => setSelectedEmployeeId(e.target.value)}
          className="employee-select"
        >
          <option value="">-- Selecione um funcionário --</option>
          {employees
            .filter((emp) => emp.active)
            .map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.name} ({employee.email})
              </option>
            ))}
        </select>
      </div>

      {selectedEmployeeId && selectedEmployee && (
        <>
          <div className="employee-info-card">
            <div className="employee-avatar-large">
              {selectedEmployee.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .slice(0, 2)}
            </div>
            <div>
              <h3>{selectedEmployee.name}</h3>
              <p>{selectedEmployee.email}</p>
            </div>
          </div>

          <div className="ticket-overview">
            <div className="overview-card">
              <h3>{openTickets.length}</h3>
              <p>Tickets Abertos</p>
            </div>
            <div className="overview-card">
              <h3>{inProgressTickets.length}</h3>
              <p>Em Andamento</p>
            </div>
            <div className="overview-card">
              <h3>{waitingTickets.length}</h3>
              <p>Aguardando</p>
            </div>
            <div className="overview-card">
              <h3>{myAssignments.length}</h3>
              <p>Total Atribuídos</p>
            </div>
          </div>

          {inProgressTickets.length > 0 && (
            <div className="tickets-section">
              <h3>🔧 Em Andamento</h3>
              <div className="tickets-list">
                {inProgressTickets.map((ticket) => (
                  <div key={ticket.id} className="ticket-item">
                    <div
                      className="ticket-header"
                      onClick={() =>
                        setExpandedTicketId(
                          expandedTicketId === ticket.id ? null : ticket.id,
                        )
                      }
                    >
                      <div className="ticket-main-info">
                        <h4>{ticket.title}</h4>
                        <span className="ticket-type">{ticket.type}</span>
                      </div>
                      <div className="ticket-status-info">
                        <span
                          className="ticket-status-badge"
                          style={{
                            backgroundColor: getStatusColor(ticket.status),
                          }}
                        >
                          {ticket.status}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openCompleteModal(ticket.id);
                          }}
                          className="primary small"
                        >
                          ✓ Concluir
                        </button>
                      </div>
                    </div>
                    {expandedTicketId === ticket.id && (
                      <div className="ticket-details-expanded">
                        <p>
                          <strong>Descrição:</strong> {ticket.description}
                        </p>
                        <p>
                          <strong>Criado em:</strong>{" "}
                          {new Date(ticket.created_at).toLocaleString()}
                        </p>
                        {ticket.started_at && (
                          <p>
                            <strong>Iniciado em:</strong>{" "}
                            {new Date(ticket.started_at).toLocaleString()}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {openTickets.length > 0 && (
            <div className="tickets-section">
              <h3>📋 Abertos (Prontos para Iniciar)</h3>
              <div className="tickets-list">
                {openTickets.map((ticket) => (
                  <div key={ticket.id} className="ticket-item">
                    <div
                      className="ticket-header"
                      onClick={() =>
                        setExpandedTicketId(
                          expandedTicketId === ticket.id ? null : ticket.id,
                        )
                      }
                    >
                      <div className="ticket-main-info">
                        <h4>{ticket.title}</h4>
                        <span className="ticket-type">{ticket.type}</span>
                      </div>
                      <div className="ticket-status-info">
                        <span
                          className="ticket-status-badge"
                          style={{
                            backgroundColor: getStatusColor(ticket.status),
                          }}
                        >
                          {ticket.status}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            startTicket(ticket.id);
                          }}
                          className="secondary small"
                        >
                          ▶ Iniciar
                        </button>
                      </div>
                    </div>
                    {expandedTicketId === ticket.id && (
                      <div className="ticket-details-expanded">
                        <p>
                          <strong>Descrição:</strong> {ticket.description}
                        </p>
                        <p>
                          <strong>Criado em:</strong>{" "}
                          {new Date(ticket.created_at).toLocaleString()}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {waitingTickets.length > 0 && (
            <div className="tickets-section">
              <h3>⏸️ Aguardando</h3>
              <div className="tickets-list">
                {waitingTickets.map((ticket) => (
                  <div key={ticket.id} className="ticket-item">
                    <div
                      className="ticket-header"
                      onClick={() =>
                        setExpandedTicketId(
                          expandedTicketId === ticket.id ? null : ticket.id,
                        )
                      }
                    >
                      <div className="ticket-main-info">
                        <h4>{ticket.title}</h4>
                        <span className="ticket-type">{ticket.type}</span>
                      </div>
                      <div className="ticket-status-info">
                        <span
                          className="ticket-status-badge"
                          style={{
                            backgroundColor: getStatusColor(ticket.status),
                          }}
                        >
                          {ticket.status}
                        </span>
                      </div>
                    </div>
                    {expandedTicketId === ticket.id && (
                      <div className="ticket-details-expanded">
                        <p>
                          <strong>Descrição:</strong> {ticket.description}
                        </p>
                        <p>
                          <strong>Criado em:</strong>{" "}
                          {new Date(ticket.created_at).toLocaleString()}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {myAssignments.length === 0 && (
            <div className="empty-state">
              <p>Nenhum ticket atribuído a este funcionário.</p>
              <p>Use a aba "Designar Funcionário" para atribuir tickets.</p>
            </div>
          )}
        </>
      )}

      {!selectedEmployeeId && (
        <div className="empty-state">
          <p>
            👆 Selecione um funcionário acima para ver os tickets atribuídos
          </p>
        </div>
      )}

      {/* Complete Ticket Modal */}
      {activeTicketId && (
        <div className="modal-overlay" onClick={() => setActiveTicketId(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>✓ Concluir Ticket</h3>
            <p className="modal-description">
              Descreva o trabalho realizado para concluir este ticket:
            </p>
            <form onSubmit={completeTicket}>
              <div className="form-group">
                <label htmlFor="description">Descrição do Trabalho *</label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ex: Problema resolvido através de reinicialização do sistema e atualização dos drivers..."
                  required
                  rows="6"
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="primary">
                  ✓ Concluir Ticket
                </button>
                <button
                  type="button"
                  className="secondary"
                  onClick={() => setActiveTicketId(null)}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default EmployeeTicketsPage;
