import { useEffect, useMemo, useState } from "react";
import { ticketService } from "../services";

function ClosedTicketsPage() {
  const [tickets, setTickets] = useState([]);
  const [filterType, setFilterType] = useState("all");

  const closedTickets = useMemo(
    () =>
      tickets.filter(
        (ticket) =>
          ticket.status === "COMPLETED" || ticket.status === "CANCELLED",
      ),
    [tickets],
  );

  const completedTickets = useMemo(
    () => closedTickets.filter((ticket) => ticket.status === "COMPLETED"),
    [closedTickets],
  );

  const cancelledTickets = useMemo(
    () => closedTickets.filter((ticket) => ticket.status === "CANCELLED"),
    [closedTickets],
  );

  const filteredTickets = useMemo(() => {
    switch (filterType) {
      case "completed":
        return completedTickets;
      case "cancelled":
        return cancelledTickets;
      default:
        return closedTickets;
    }
  }, [filterType, closedTickets, completedTickets, cancelledTickets]);

  const loadTickets = async () => {
    const rows = await ticketService.list();
    setTickets(Array.isArray(rows) ? rows : []);
  };

  useEffect(() => {
    loadTickets().catch(() => {});
  }, []);

  const getResolutionTime = (ticket) => {
    if (ticket.created_at && ticket.finished_at) {
      const created = new Date(ticket.created_at);
      const finished = new Date(ticket.finished_at);
      const diffMs = finished - created;
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const diffHours = Math.floor(
        (diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
      );
      return `${diffDays}d ${diffHours}h`;
    }
    return "-";
  };

  const stats = {
    total: closedTickets.length,
    completed: completedTickets.length,
    cancelled: cancelledTickets.length,
    completionRate:
      closedTickets.length > 0
        ? ((completedTickets.length / closedTickets.length) * 100).toFixed(1)
        : 0,
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Closed Tickets</h2>
        <button type="button" onClick={loadTickets} className="secondary">
          Refresh
        </button>
      </div>

      <div className="ticket-stats">
        <div className="stat-card">
          <h3>{stats.total}</h3>
          <p>Total Closed</p>
        </div>
        <div className="stat-card">
          <h3>{stats.completed}</h3>
          <p>Completed</p>
        </div>
        <div className="stat-card">
          <h3>{stats.cancelled}</h3>
          <p>Cancelled</p>
        </div>
        <div className="stat-card">
          <h3>{stats.completionRate}%</h3>
          <p>Completion Rate</p>
        </div>
      </div>

      <div className="filter-section">
        <label htmlFor="filter">Filter by:</label>
        <select
          id="filter"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="all">All Closed</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {filteredTickets.length > 0 ? (
        <div className="section">
          <table className="data-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Type</th>
                <th>Status</th>
                <th>Created</th>
                <th>Finished</th>
                <th>Resolution Time</th>
              </tr>
            </thead>
            <tbody>
              {filteredTickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td>{ticket.title}</td>
                  <td>{ticket.type}</td>
                  <td>
                    <span className={`status status-${ticket.status.toLowerCase()}`}>
                      {ticket.status}
                    </span>
                  </td>
                  <td>{new Date(ticket.created_at).toLocaleDateString()}</td>
                  <td>
                    {ticket.finished_at
                      ? new Date(ticket.finished_at).toLocaleDateString()
                      : "-"}
                  </td>
                  <td>{getResolutionTime(ticket)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="empty-state">No closed tickets found</p>
      )}
    </section>
  );
}

export default ClosedTicketsPage;
