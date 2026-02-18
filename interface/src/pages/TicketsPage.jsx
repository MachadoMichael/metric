import { useEffect, useMemo, useState } from "react";

import { clientService, ticketService } from "../services";

const initialEvaluation = {
  ticket_id: "",
  client_id: "",
  rating: 5,
  comment: "",
};

function TicketsPage() {
  const [tickets, setTickets] = useState([]);
  const [clients, setClients] = useState([]);
  const [completedWithoutEvaluation, setCompletedWithoutEvaluation] = useState(
    [],
  );
  const [evaluation, setEvaluation] = useState(initialEvaluation);
  const [activeTicketId, setActiveTicketId] = useState(null);
  const [message, setMessage] = useState(null);

  const openTickets = useMemo(
    () =>
      tickets.filter(
        (ticket) =>
          ticket.status !== "COMPLETED" && ticket.status !== "CANCELLED",
      ),
    [tickets],
  );

  const loadTickets = async () => {
    const rows = await ticketService.list();
    setTickets(Array.isArray(rows) ? rows : []);
  };

  const loadCompletedWithoutEvaluation = async () => {
    const rows = await ticketService.listCompletedWithoutEvaluation();
    setCompletedWithoutEvaluation(Array.isArray(rows) ? rows : []);
  };

  const loadClients = async () => {
    const rows = await clientService.list();
    setClients(Array.isArray(rows) ? rows : []);
  };

  useEffect(() => {
    loadTickets().catch(() => {});
    loadCompletedWithoutEvaluation().catch(() => {});
    loadClients().catch(() => {});
  }, []);

  const startEvaluation = (ticketId, clientId) => {
    setActiveTicketId(ticketId);
    setEvaluation({
      ...initialEvaluation,
      ticket_id: ticketId,
      client_id: clientId || "",
    });
    setMessage(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage(null);

    try {
      const response = await ticketService.evaluate(
        evaluation.ticket_id,
        evaluation.client_id,
        Number(evaluation.rating),
        evaluation.comment || null,
      );
      setMessage(`Evaluation created: ${response.id}`);
      setEvaluation(initialEvaluation);
      setActiveTicketId(null);
      await loadTickets();
      await loadCompletedWithoutEvaluation();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Tickets</h2>
        <button type="button" onClick={loadTickets} className="secondary">
          Refresh
        </button>
      </div>

      <div className="list">
        <h3>Open Tickets</h3>
        {openTickets.length === 0 && <p className="muted">No open tickets.</p>}
        {openTickets.map((ticket) => (
          <div key={ticket.id} className="list-row">
            <div>
              <strong>{ticket.title}</strong>
              <span>{ticket.description}</span>
              <span className="badge">{ticket.status}</span>
            </div>
            <span className="mono">{ticket.id}</span>
          </div>
        ))}
      </div>

      <div className="list">
        <h3>Completed Tickets Awaiting Evaluation</h3>
        {completedWithoutEvaluation.length === 0 && (
          <p className="muted">No completed tickets awaiting evaluation.</p>
        )}
        {completedWithoutEvaluation.map((ticket) => (
          <div key={ticket.id} className="card">
            <div className="card-header">
              <div>
                <strong>{ticket.title}</strong>
                <span>{ticket.description}</span>
              </div>
              <button
                type="button"
                onClick={() => startEvaluation(ticket.id, ticket.client_id)}
              >
                Evaluate
              </button>
            </div>
            <div className="card-meta">
              <span className="mono">Ticket: {ticket.id}</span>
              <span className="mono">Client: {ticket.client_id}</span>
            </div>

            {activeTicketId === ticket.id && (
              <form className="form" onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor={`evaluation-client-${ticket.id}`}>
                    Client
                  </label>
                  <select
                    id={`evaluation-client-${ticket.id}`}
                    value={evaluation.client_id}
                    onChange={(event) =>
                      setEvaluation({
                        ...evaluation,
                        client_id: event.target.value,
                      })
                    }
                    required
                  >
                    <option value="">Select a client</option>
                    {clients.map((client) => (
                      <option key={client.id} value={client.id}>
                        {client.name} ({client.email})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor={`evaluation-rating-${ticket.id}`}>
                    Rating
                  </label>
                  <select
                    id={`evaluation-rating-${ticket.id}`}
                    value={evaluation.rating}
                    onChange={(event) =>
                      setEvaluation({
                        ...evaluation,
                        rating: event.target.value,
                      })
                    }
                  >
                    <option value={1}>1 - Poor</option>
                    <option value={2}>2 - Fair</option>
                    <option value={3}>3 - Good</option>
                    <option value={4}>4 - Very good</option>
                    <option value={5}>5 - Excellent</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor={`evaluation-comment-${ticket.id}`}>
                    Comment (optional)
                  </label>
                  <textarea
                    id={`evaluation-comment-${ticket.id}`}
                    value={evaluation.comment}
                    onChange={(event) =>
                      setEvaluation({
                        ...evaluation,
                        comment: event.target.value,
                      })
                    }
                    rows={3}
                  />
                </div>
                <div className="actions">
                  <button type="submit">Submit Evaluation</button>
                  <button
                    type="button"
                    className="secondary"
                    onClick={() => setActiveTicketId(null)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        ))}
        {message && <p className="info">{message}</p>}
      </div>
    </section>
  );
}

export default TicketsPage;
