import { useEffect, useState } from 'react'

import { clientService, ticketService } from '../services'

const initialForm = {
  client_id: '',
  type: 1,
  title: '',
  description: '',
  parent_ticket_id: ''
}

function CreateTicketPage() {
  const [clients, setClients] = useState([])
  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    clientService.list().then(setClients).catch(() => {})
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage(null)

    try {
      const payload = {
        client_id: form.client_id,
        type: Number(form.type),
        title: form.title,
        description: form.description,
        parent_ticket_id: form.parent_ticket_id || null
      }
      const response = await ticketService.create(payload)
      setMessage(`Ticket created: ${response.id}`)
      setForm(initialForm)
    } catch (err) {
      setMessage(err.message)
    }
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Create Ticket</h2>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="ticket-client">Client</label>
          <select
            id="ticket-client"
            value={form.client_id}
            onChange={(event) => setForm({ ...form, client_id: event.target.value })}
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
          <label htmlFor="ticket-type">Ticket Type</label>
          <select
            id="ticket-type"
            value={form.type}
            onChange={(event) => setForm({ ...form, type: event.target.value })}
          >
            <option value={1}>1 - Technical</option>
            <option value={2}>2 - Financial</option>
            <option value={3}>3 - Support</option>
            <option value={4}>4 - Maintenance</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="ticket-title">Title</label>
          <input
            id="ticket-title"
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="ticket-description">Description</label>
          <textarea
            id="ticket-description"
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
            rows={3}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="ticket-parent">Parent Ticket (optional)</label>
          <input
            id="ticket-parent"
            value={form.parent_ticket_id}
            onChange={(event) => setForm({ ...form, parent_ticket_id: event.target.value })}
            placeholder="UUID"
          />
        </div>
        <button type="submit">Create Ticket</button>
      </form>
      {message && <p className="info">{message}</p>}
    </section>
  )
}

export default CreateTicketPage
