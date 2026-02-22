import { useState } from "react";

function LoginPage({ onLoginClient, onLoginEmployee, onBack }) {
  const [activeTab, setActiveTab] = useState("clients");
  const [clientForm, setClientForm] = useState({ email: "", name: "" });
  const [employeeForm, setEmployeeForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);

  const handleClientLogin = (e) => {
    e.preventDefault();
    setError(null);

    if (!clientForm.email || !clientForm.name) {
      setError("Por favor, preencha todos os campos");
      return;
    }

    onLoginClient({
      id: "client-" + Date.now(),
      email: clientForm.email,
      name: clientForm.name,
      role: "client",
    });
  };

  const handleEmployeeLogin = (e) => {
    e.preventDefault();
    setError(null);

    if (!employeeForm.email || !employeeForm.password) {
      setError("Por favor, preencha todos os campos");
      return;
    }

    onLoginEmployee({
      id: "employee-" + Date.now(),
      email: employeeForm.email,
      name: employeeForm.email.split("@")[0],
      role: "employee",
    });
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <button className="back-button" onClick={onBack}>
          ← Voltar
        </button>

        <div className="login-header">
          <span className="login-logo">📊</span>
          <h1>METRIC</h1>
          <p>Management Engine for Tickets, Reports, Insights & Control</p>
        </div>

        <div className="login-tabs">
          <button
            className={`login-tab ${activeTab === "clients" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("clients");
              setError(null);
            }}
          >
            👤 Cliente
          </button>
          <button
            className={`login-tab ${activeTab === "employees" ? "active" : ""}`}
            onClick={() => {
              setActiveTab("employees");
              setError(null);
            }}
          >
            💼 Funcionário
          </button>
        </div>

        {error && <div className="message error">{error}</div>}

        {activeTab === "clients" && (
          <form onSubmit={handleClientLogin} className="login-form">
            <h2>Login Cliente</h2>
            <p className="form-description">
              Acesse sua conta para gerenciar seus tickets e avaliações
            </p>

            <div className="form-group">
              <label htmlFor="client-name">Nome Completo</label>
              <input
                id="client-name"
                type="text"
                value={clientForm.name}
                onChange={(e) =>
                  setClientForm({ ...clientForm, name: e.target.value })
                }
                placeholder="Ex: João Silva"
              />
            </div>

            <div className="form-group">
              <label htmlFor="client-email">Email</label>
              <input
                id="client-email"
                type="email"
                value={clientForm.email}
                onChange={(e) =>
                  setClientForm({ ...clientForm, email: e.target.value })
                }
                placeholder="Ex: joao@email.com"
              />
            </div>

            <button type="submit" className="primary">
              Entrar como Cliente
            </button>
          </form>
        )}

        {activeTab === "employees" && (
          <form onSubmit={handleEmployeeLogin} className="login-form">
            <h2>Login Funcionário</h2>
            <p className="form-description">
              Acesse sua conta para gerenciar tickets e análises
            </p>

            <div className="form-group">
              <label htmlFor="employee-email">Email Corporativo</label>
              <input
                id="employee-email"
                type="email"
                value={employeeForm.email}
                onChange={(e) =>
                  setEmployeeForm({ ...employeeForm, email: e.target.value })
                }
                placeholder="Ex: maria@empresa.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="employee-password">Senha</label>
              <input
                id="employee-password"
                type="password"
                value={employeeForm.password}
                onChange={(e) =>
                  setEmployeeForm({ ...employeeForm, password: e.target.value })
                }
                placeholder="Sua senha segura"
              />
            </div>

            <button type="submit" className="primary">
              Entrar como Funcionário
            </button>
          </form>
        )}

        <div className="login-footer">
          <p>🔒 Conexão segura | Dados protegidos</p>
          <p className="demo-note">
            Demo: Use qualquer email e senha para funcionário
          </p>
        </div>
      </div>

      <div className="login-background">
        <img src="/landing-hero.svg" alt="Background" />
      </div>
    </div>
  );
}

export default LoginPage;
