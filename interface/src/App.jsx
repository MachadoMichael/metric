import "./App.css";
import { useEffect, useState } from "react";

import { healthService } from "./services";
import { HomePage, ClientsPage, CreateTicketPage, TicketsPage } from "./pages";

const tabs = [
  { key: "home", label: "Home", component: HomePage },
  { key: "clients", label: "Clientes", component: ClientsPage },
  { key: "create-ticket", label: "Criar Ticket", component: CreateTicketPage },
  { key: "tickets", label: "Tickets & Avaliacao", component: TicketsPage },
];

function App() {
  const [activeTab, setActiveTab] = useState(tabs[0].key);
  const [health, setHealth] = useState(null);
  const [healthError, setHealthError] = useState(null);
  const [isHealthLoading, setIsHealthLoading] = useState(true);
  const [lastChecked, setLastChecked] = useState(null);

  useEffect(() => {
    const loadHealth = async () => {
      try {
        const data = await healthService.get();
        setHealth(data);
      } catch (err) {
        setHealthError(err.message);
      } finally {
        setIsHealthLoading(false);
        setLastChecked(new Date());
      }
    };

    loadHealth();
  }, []);

  const ActiveComponent =
    tabs.find((tab) => tab.key === activeTab)?.component ?? HomePage;
  const statusTone = isHealthLoading
    ? "status-loading"
    : healthError
      ? "status-error"
      : health?.status === "ok"
        ? "status-ok"
        : "status-unknown";
  const statusText = isHealthLoading
    ? "Verificando"
    : healthError
      ? "Offline"
      : health?.status === "ok"
        ? "Online"
        : "Indefinido";
  const statusMessage = isHealthLoading
    ? "Consultando a API para confirmar disponibilidade."
    : healthError
      ? `Erro: ${healthError}`
      : health?.status === "ok"
        ? "Tudo certo por aqui. Servicos respondendo normalmente."
        : "Aguardando uma resposta valida da API.";
  const lastCheckedText = lastChecked ? lastChecked.toLocaleTimeString() : "--";

  return (
    <div className="app">
      <nav id="app-tabs" className="tabs">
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
        {activeTab === "home" ? (
          <HomePage
            onSelectTab={setActiveTab}
            statusTone={statusTone}
            statusText={statusText}
            statusMessage={statusMessage}
            lastCheckedText={lastCheckedText}
          />
        ) : (
          <ActiveComponent />
        )}
      </main>
    </div>
  );
}

export default App;
