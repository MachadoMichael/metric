import "../App.css";

function HomePage({
  onSelectTab,
  statusTone,
  statusText,
  statusMessage,
  lastCheckedText,
  viewMode = "client",
  user = null,
  onTryNow = null,
}) {
  const scrollToTabs = () =>
    document.getElementById("app-tabs")?.scrollIntoView({
      behavior: "smooth",
    });

  const isClientView = viewMode === "client";

  // If user is logged in, show personalized home page
  if (user) {
    return (
      <section className="landing">
        <div className="landing-hero">
          <div className="landing-hero-content">
            <h1 className="landing-title">👋 Bem-vindo, {user.name}!</h1>
            <p className="landing-subtitle">
              {isClientView
                ? "Você está na visão de cliente. Gerencie seus tickets e avaliações de atendimento."
                : "Você está na visão de funcionário. Gerencie seus tickets e analise o desempenho."}
            </p>
            <div className="landing-actions">
              <button
                type="button"
                onClick={() => {
                  onSelectTab(isClientView ? "my-tickets" : "employee-tickets");
                  scrollToTabs();
                }}
              >
                {isClientView ? "📋 Ver meus tickets" : "📋 Meus Tickets"}
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectTab(
                    isClientView ? "create-ticket" : "assign-employees",
                  );
                  scrollToTabs();
                }}
                className="secondary"
              >
                {isClientView ? "➕ Criar Ticket" : "👥 Designar Funcionário"}
              </button>
            </div>
          </div>
        </div>

        <div className="landing-proof">
          <div className="proof-item">
            <span className="proof-value">✅</span>
            <span className="proof-label">Sistema Operacional</span>
          </div>
          <div className="proof-item">
            <span className="proof-value">🔒</span>
            <span className="proof-label">Conectado</span>
          </div>
          <div className="proof-item">
            <span className="proof-value">⚡</span>
            <span className="proof-label">Pronto para Usar</span>
          </div>
        </div>

        <div className="landing-status">
          <div>
            <h2>Status do Sistema</h2>
            <p>
              Verifique a disponibilidade da API e mantenha-se informado sobre o
              status dos serviços.
            </p>
          </div>
          <div className="status-pill status-compact">
            <span className={`status-dot ${statusTone}`} />
            <div>
              <strong>{statusText}</strong>
              <span className="status-meta">
                Última verificação: {lastCheckedText}
              </span>
            </div>
          </div>
          <p className="status-message">{statusMessage}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="landing">
      <div className="landing-hero">
        <div className="landing-hero-content">
          <span className="landing-tag landing-tag--hero">METRIC</span>
          <h1 className="landing-title">
            {isClientView
              ? "Acompanhe seus tickets e avaliações"
              : "Gestão inteligente de tickets, relatórios e insights"}
          </h1>
          <p className="landing-subtitle">
            {isClientView
              ? "Visualize o status dos seus chamados, crie novos tickets e avalie o atendimento recebido."
              : "Centralize chamados, monitore SLAs e entregue uma experiência impecável para os seus clientes com o METRIC."}
          </p>
          <div className="landing-actions">
            <button
              type="button"
              onClick={() => {
                onSelectTab(isClientView ? "my-tickets" : "employee-tickets");
                scrollToTabs();
              }}
            >
              {isClientView ? "Ver meus tickets" : "Gerenciar tickets"}
            </button>
            <button
              type="button"
              className="secondary"
              onClick={() =>
                document.getElementById("landing-features")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Ver recursos
            </button>
          </div>
        </div>
        <div className="landing-media">
          <img
            className="landing-image"
            src="/landing-hero.svg"
            alt="Ilustracao do painel METRIC"
          />
          <div className="landing-card">
            <img src="/landing-dashboard.svg" alt="" aria-hidden="true" />
            <div>
              <p className="landing-card-title">
                {isClientView
                  ? "Acompanhamento em tempo real"
                  : "Painel em tempo real"}
              </p>
              <p className="landing-card-text">
                {isClientView
                  ? "Veja o status dos seus tickets e histórico de atendimentos."
                  : "Veja prioridades, SLAs e produtividade em um único lugar."}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="landing-proof">
        <div className="proof-item">
          <span className="proof-value">+35%</span>
          <span className="proof-label">Produtividade do time</span>
        </div>
        <div className="proof-item">
          <span className="proof-value">-28%</span>
          <span className="proof-label">Tempo medio de resolucao</span>
        </div>
        <div className="proof-item">
          <span className="proof-value">99,9%</span>
          <span className="proof-label">Satisfacao monitorada</span>
        </div>
      </div>

      <div id="landing-features" className="landing-grid">
        {isClientView ? (
          <>
            <article className="feature-card">
              <img src="/landing-support.svg" alt="" aria-hidden="true" />
              <h3>Acompanhe seus tickets</h3>
              <p>
                Visualize o status de todos os seus chamados em tempo real e
                acompanhe o progresso do atendimento.
              </p>
            </article>
            <article className="feature-card">
              <img src="/landing-insights.svg" alt="" aria-hidden="true" />
              <h3>Crie novos chamados</h3>
              <p>
                Abertura rápida e fácil de tickets com todas as informações
                necessárias para um atendimento eficiente.
              </p>
            </article>
            <article className="feature-card">
              <img src="/landing-collab.svg" alt="" aria-hidden="true" />
              <h3>Avalie o atendimento</h3>
              <p>
                Compartilhe sua experiência e ajude a melhorar continuamente a
                qualidade do suporte.
              </p>
            </article>
          </>
        ) : (
          <>
            <article className="feature-card">
              <img src="/landing-support.svg" alt="" aria-hidden="true" />
              <h3>Fluxo de atendimento fluido</h3>
              <p>
                Automatize o roteamento de tickets, mantenha histórico completo
                e ganhe velocidade na resolução.
              </p>
            </article>
            <article className="feature-card">
              <img src="/landing-insights.svg" alt="" aria-hidden="true" />
              <h3>Insights que geram ação</h3>
              <p>
                Dashboards estratégicos para tomar decisões rápidas e seguras.
              </p>
            </article>
            <article className="feature-card">
              <img src="/landing-collab.svg" alt="" aria-hidden="true" />
              <h3>Times alinhados</h3>
              <p>
                Comentários, avaliação e indicadores para manter todo mundo na
                mesma página.
              </p>
            </article>
          </>
        )}
      </div>

      <div className="landing-status">
        <div>
          <h2>Status em tempo real</h2>
          <p>
            Transparencia total sobre a disponibilidade da API antes de voce
            comecar.
          </p>
        </div>
        <div className="status-pill status-compact">
          <span className={`status-dot ${statusTone}`} />
          <div>
            <strong>{statusText}</strong>
            <span className="status-meta">
              Ultima verificacao: {lastCheckedText}
            </span>
          </div>
        </div>
        <p className="status-message">{statusMessage}</p>
      </div>

      <div className="landing-cta">
        <div>
          <h2>Pronto para elevar o nivel do seu suporte?</h2>
          <p>
            Experimente o METRIC e veja como seus clientes ficam mais felizes
            quando o atendimento e rapido e organizado.
          </p>
        </div>
        <button type="button" onClick={onTryNow}>
          Teste Agora
        </button>
      </div>
    </section>
  );
}

export default HomePage;
