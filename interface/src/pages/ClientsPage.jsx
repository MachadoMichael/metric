import { useEffect, useState } from "react";

import { clientService } from "../services";

const initialForm = { name: "", email: "" };

function ClientsPage() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState(null);

  const loadClients = async () => {
    const rows = await clientService.list();
    if (Array.isArray(rows)) {
      setClients(rows);
      return;
    }
    setClients([]);
    setMessage("Client list is unavailable. Check the API response format.");
  };

  useEffect(() => {
    loadClients().catch(() => {});
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage(null);

    try {
      const response = await clientService.create(form);
      setMessage(`Client created: ${response.id}`);
      setForm(initialForm);
      await loadClients();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Clients</h2>
        <button type="button" onClick={loadClients} className="secondary">
          Refresh
        </button>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="client-name">Name</label>
          <input
            id="client-name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="client-email">Email</label>
          <input
            id="client-email"
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm({ ...form, email: event.target.value })
            }
            required
          />
        </div>
        <button type="submit">Create Client</button>
      </form>
      {message && <p className="info">{message}</p>}
      <div className="list">
        {clients.length === 0 && <p className="muted">No clients found.</p>}
        {clients.map((client) => (
          <div key={client.id} className="list-row">
            <div>
              <strong>{client.name}</strong>
              <span>{client.email}</span>
            </div>
            <span className="mono">{client.id}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ClientsPage;
