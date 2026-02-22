import { useEffect, useMemo, useState } from "react";
import { ticketService, clientService } from "../services";

function MyTicketsPage() {
  const [tickets, setTickets] = useState([]);
  const [clients, setClients] = useState([]);
  const [selectedClientId, setSelectedClientId] = useState("");
  const [expandedTicketId, setExpandedTicketId] = useState(null);

  const myTickets = useMemo(() => {
    if (!selectedClientId) return [];
    return tickets.filter((ticket) => ticket.client_id === selectedClientId);
  }, [tickets, selectedClientId]);

  const openTickets = useMemo(
    () =>
      myTickets.filter(
        (t) => t.status === "OPEN" || t.status === "IN_PROGRESS" || t.status === "WAITING"
      ),
    [myTickets]
  );

  const completedTickets = useMemo(
    () => myTickets.filter((t) => t.status === "COMPLETED"),
    [myTickets]
  );

  const loadTickets = async () => {
    try {
      const rows = await ticketService.list();
      setTickets(Array.isArray(rows) ? rows : []);
    } catch (err) {
      console.error("Error loading tickets:", err);
    }
  };

  const loadClients = async () => {
    try {
      const rows = await clientService.list();
      setClients(Array.isArray(rows) ? rows : []);
    } catch (err) {
      console.error("Error loading clients:", err);
    }
  };

  useEffect(() => {
    loadTickets();
    loadClients();
  }, []);

  const toggleExpand = (ticketId) => {
    setExpandedTicketId(expandedTicketId === ticketId ? null : ticketId);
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

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Meus Tickets</h2>
        <button type="button" onClick={loadTickets} className="secondary">
          Atualizar
        </button>
      </div>

      <div className="client-selector-section">
        <label htmlFor="client-select">Selecione seu perfil:</label>
        <select
          id="client-select"
          value={selectedClientId}
          onChange={(e) => setSelectedClientId(e.target.value)}
          className="client-select"
        >
          <option value="">-- Selecione um cliente --</option>
          {clients.map((client) => (
            <option key={client.id} value={client.id}>
              {client.name} ({client.email})
            </option>
          ))}
        </select>
      </div>

      {selectedClientId && (
        <>
          <div className="ticket-overview">
            <div className="overview-card">
              <h3>{openTickets.length}</h3>
              <p>Tickets Abertos</p>
            </div>
            <div className="overview-card">
              <h3>{completedTickets.length}</h3>
              <p>Tickets Concluídos</p>
            </div>
            <div className="overview-card">
              <h3>{myTickets.length}</h3>
              <p>Total de Tickets</p>
            </div>
          </div>

          {openTickets.length > 0 && (
            <div className="tickets-section">
              <h3>Tickets em Andamento</h3>
              <div className="tickets-list">
                {openTickets.map((ticket) => (
                  <div key={ticket.id} className="ticket-item">
                    <div
                      className="ticket-header"
                      onClick={() => toggleExpand(ticket.id)}
                    >
                      <div className="ticket-main-info">
                        <h4>{ticket.title}</h4>
                        <span className="ticket-type">{ticket.type}</span>
                      </div>
                      <div className="ticket-status-info">
                        <span
                          className="ticket-status-badge"
                          style={{ backgroundColor: getStatusColor(ticket.status) }}
                        >
                          {ticket.status}
                        </span>
                        <span className="ticket-date">
                          {new Date(ticket.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    {expandedTicketId === ticket.id && (
                      <div className="ticket-details-expanded">
                        <p><strong>Descrição:</strong> {ticket.description}</p>
                        {ticket.started_at && (
                          <p>
                            <strong>Iniciado em:</strong>{" "}
                            {new Date(ticket.started_at).toLocaleString()}
                          </p>
                        )}
                        {ticket.assignments && ticket.assignments.length > 0 && (
                          <p>
                            <strong>Funcionários:</strong>{" "}
                            {ticket.assignments.filter((a) => !a.unassigned_at).length}{" "}
                            atribuídos
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {completedTickets.length > 0 && (
            <div className="tickets-section">
              <h3>Tickets Concluídos</h3>
              <div className="tickets-list">
                {completedTickets.map((ticket) => (
                  <div key={ticket.id} className="ticket-item completed">
                    <div
                      className="ticket-header"
                      onClick={() => toggleExpand(ticket.id)}
                    >
                      <div className="ticket-main-info">
                        <h4>{ticket.title}</h4>
                        <span className="ticket-type">{ticket.type}</span>
                      </div>
                      <div className="ticket-status-info">
                        <span
                          className="ticket-status-badge"
                          style={{ backgroundColor: getStatusColor(ticket.status) }}
                        >
                          {ticket.status}
                        </span>
                        <span className="ticket-date">
                          Concluído em:{" "}
                          {new Date(ticket.finished_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    {expandedTicketId === ticket.id && (
                      <div className="ticket-details-expanded">
                        <p><strong>Descrição:</strong> {ticket.description}</p>
                        <p>
                          <strong>Tempo de resolução:</strong>{" "}
                          {Math.floor(
                            (new Date(ticket.finished_at) -
                              new Date(ticket.created_at)) /
                              (1000 * 60 * 60 * 24)
                          )}{" "}
                          dias
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {myTickets.length === 0 && (
            <div className="empty-state">
              <p>Você ainda não tem tickets.</p>
              <p>Crie seu primeiro ticket usando o menu "Criar Ticket".</p>
            </div>
          )}
        </>
      )}

      {!selectedClientId && (
        <div className="empty-state">
          <p>Selecione seu perfil acima para ver seus tickets</p>
        </div>
      )}
    </section>
  );
}

export default MyTicketsPage;
