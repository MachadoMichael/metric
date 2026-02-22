import "./App.css";
import { useEffect, useState } from "react";

import { healthService } from "./services";
import {
  HomePage,
  ClientsPage,
  CreateTicketPage,
  TicketsPage,
  EmployeeTicketsPage,
  ClosedTicketsPage,
  AnalyticsDashboardPage,
  AssignEmployeePage,
  EmployeesPage,
  MyTicketsPage,
  LoginPage,
} from "./pages";

// Client-focused tabs
const clientTabs = [
  { key: "home", label: "🏠 Home", component: HomePage },
  { key: "my-tickets", label: "📋 Meus Tickets", component: MyTicketsPage },
  {
    key: "create-ticket",
    label: "➕ Criar Ticket",
    component: CreateTicketPage,
  },
  { key: "tickets", label: "⭐ Avaliar Tickets", component: TicketsPage },
];

// Employee-focused tabs
const employeeTabs = [
  { key: "home", label: "🏠 Home", component: HomePage },
  {
    key: "employee-tickets",
    label: "📋 Meus Tickets",
    component: EmployeeTicketsPage,
  },
  {
    key: "assign-employees",
    label: "👥 Designar Funcionário",
    component: AssignEmployeePage,
  },
  {
    key: "employees",
    label: "👤 Gerenciar Funcionários",
    component: EmployeesPage,
  },
  {
    key: "closed-tickets",
    label: "✅ Tickets Fechados",
    component: ClosedTicketsPage,
  },
  {
    key: "analytics",
    label: "📊 Analytics",
    component: AnalyticsDashboardPage,
  },
];

function App() {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [viewMode, setViewMode] = useState("client");
  const [activeTab, setActiveTab] = useState("home");
  const [health, setHealth] = useState(null);
  const [healthError, setHealthError] = useState(null);
  const [isHealthLoading, setIsHealthLoading] = useState(true);
  const [lastChecked, setLastChecked] = useState(null);

  const currentTabs = viewMode === "client" ? clientTabs : employeeTabs;

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("metric_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setShowLogin(false);
    }
  }, []);

  // Load health check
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

  const handleLoginClient = (clientUser) => {
    setUser(clientUser);
    setViewMode("client");
    setActiveTab("home");
    setShowLogin(false);
    localStorage.setItem("metric_user", JSON.stringify(clientUser));
  };

  const handleLoginEmployee = (employeeUser) => {
    setUser(employeeUser);
    setViewMode("employee");
    setActiveTab("home");
    setShowLogin(false);
    localStorage.setItem("metric_user", JSON.stringify(employeeUser));
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab("home");
    setShowLogin(false);
    localStorage.removeItem("metric_user");
  };

  const switchMode = (mode) => {
    setViewMode(mode);
    setActiveTab("home");
  };

  const handleTryNow = () => {
    setShowLogin(true);
  };

  const ActiveComponent =
    currentTabs.find((tab) => tab.key === activeTab)?.component ?? HomePage;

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

  // Show login page if user chose to login
  if (showLogin && !user) {
    return (
      <LoginPage
        onLoginClient={handleLoginClient}
        onLoginEmployee={handleLoginEmployee}
        onBack={() => setShowLogin(false)}
      />
    );
  }

  // Show landing page if not logged in and not trying to login
  if (!user && !showLogin) {
    return (
      <HomePage
        onSelectTab={setActiveTab}
        statusTone={statusTone}
        statusText={statusText}
        statusMessage={statusMessage}
        lastCheckedText={lastCheckedText}
        viewMode={viewMode}
        user={null}
        onTryNow={handleTryNow}
      />
    );
  }

  // Show application if logged in
  return (
    <div className="app">
      <div className="app-header">
        <div className="brand-section">
          <div className="brand-logo">
            <span className="logo-icon">📊</span>
            <span className="brand-name">METRIC</span>
          </div>
          <span className="brand-tagline">
            {user.role === "client" ? "Cliente" : "Funcionário"}
          </span>
        </div>

        <div className="role-switcher">
          <button
            className={viewMode === "client" ? "role-btn active" : "role-btn"}
            onClick={() => switchMode("client")}
          >
            👤 Visão Cliente
          </button>
          <button
            className={viewMode === "employee" ? "role-btn active" : "role-btn"}
            onClick={() => switchMode("employee")}
          >
            💼 Visão Funcionário
          </button>
        </div>

        <div className="health-section">
          <div className="health-indicator">
            <span className={`health-dot ${statusTone}`}></span>
            <span className="health-text">{statusText}</span>
          </div>
          <div className="user-menu">
            <span className="user-name">{user.name}</span>
            <button onClick={handleLogout} className="logout-btn">
              🚪 Sair
            </button>
          </div>
        </div>
      </div>

      <nav id="app-tabs" className="tabs">
        {currentTabs.map((tab) => (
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
            viewMode={viewMode}
            user={user}
          />
        ) : (
          <ActiveComponent />
        )}
      </main>
    </div>
  );
}

export default App;
