import './App.css'
import { useState, useEffect } from 'react'

function App() {
  const [health, setHealth] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('http://127.0.0.1:5555/health')
      .then(res => res.json())
      .then(data => {
        setHealth(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return (
    <div className="app">
      <header>
        <h1>Attendance & Service Ticket Management System</h1>
      </header>

      <main>
        <section className="status">
          <h2>API Status</h2>
          {loading && <p>Checking API...</p>}
          {error && <p className="error">Error: {error}</p>}
          {health && health.status === 'ok' && (
            <p className="success">✓ API is running</p>
          )}
        </section>

        <section className="features">
          <h2>Features</h2>
          <ul>
            <li>Clients Management (CRUD)</li>
            <li>Employees Management (CRUD)</li>
            <li>Service Tickets Workflow</li>
            <li>Analytics & Reports</li>
          </ul>
        </section>

        <section className="links">
          <h2>Quick Links</h2>
          <ul>
            <li><a href="http://127.0.0.1:5555/docs" target="_blank">API Documentation (Swagger)</a></li>
            <li><a href="http://127.0.0.1:5555/openapi.json" target="_blank">OpenAPI Schema</a></li>
          </ul>
        </section>
      </main>
    </div>
  )
}

export default App
