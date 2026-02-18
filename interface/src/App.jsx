import "./App.css";
import { useEffect, useState } from "react";

import { healthService } from "./services";
import { ClientsPage, CreateTicketPage, TicketsPage } from "./pages";

const tabs = [
  { key: "clients", label: "Clients", component: ClientsPage },
  { key: "create-ticket", label: "Create Ticket", component: CreateTicketPage },
  { key: "tickets", label: "Tickets & Evaluation", component: TicketsPage },
];

function App() {
  const [activeTab, setActiveTab] = useState(tabs[0].key);
  const [health, setHealth] = useState(null);
  const [healthError, setHealthError] = useState(null);
  const [isHealthLoading, setIsHealthLoading] = useState(true);

  useEffect(() => {
    const loadHealth = async () => {
      try {
        const data = await healthService.get();
        setHealth(data);
      } catch (err) {
        setHealthError(err.message);
      } finally {
        setIsHealthLoading(false);
      }
    };

    loadHealth();
  }, []);

  const ActiveComponent =
    tabs.find((tab) => tab.key === activeTab)?.component ?? ClientsPage;

  return (
    <div className="app">
      <header>
        <div>
          <h1>Attendance & Service Ticket Management System</h1>
          <p>Client portal for ticket creation, tracking, and evaluation.</p>
        </div>
        <div className="status-card">
          <h3>API Status</h3>
          {isHealthLoading && <p>Checking API...</p>}
          {healthError && <p className="error">Error: {healthError}</p>}
          {health && health.status === "ok" && (
            <p className="success">✓ API is running</p>
          )}
        </div>
      </header>

      <nav className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={tab.key === activeTab ? "tab active" : "tab"}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main>
        <ActiveComponent />
      </main>
    </div>
  );
}

export default App;
