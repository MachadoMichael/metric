import "../App.css";

function HomePage({
  onSelectTab,
  statusTone,
  statusText,
  statusMessage,
  lastCheckedText,
}) {
  const scrollToTabs = () =>
    document.getElementById("app-tabs")?.scrollIntoView({
      behavior: "smooth",
    });

  return (
    <section className="landing">
      <div className="landing-hero">
        <div className="landing-hero-content">
          <span className="landing-tag landing-tag--hero">METRIC</span>
          <h1 className="landing-title">
            Gestao inteligente de tickets, relatorios e insights.
          </h1>
          <p className="landing-subtitle">
            Centralize chamados, monitore SLAs e entregue uma experiencia
            impecavel para os seus clientes com o METRIC.
          </p>
          <div className="landing-actions">
            <button
              type="button"
              onClick={() => {
                onSelectTab("create-ticket");
                scrollToTabs();
              }}
            >
              Quero testar agora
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
              <p className="landing-card-title">Painel em tempo real</p>
              <p className="landing-card-text">
                Veja prioridades, SLAs e produtividade em um unico lugar.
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
        <article className="feature-card">
          <img src="/landing-support.svg" alt="" aria-hidden="true" />
          <h3>Fluxo de atendimento fluido</h3>
          <p>
            Automatize o roteamento de tickets, mantenha historico completo e
            ganhe velocidade na resolucao.
          </p>
        </article>
        <article className="feature-card">
          <img src="/landing-insights.svg" alt="" aria-hidden="true" />
          <h3>Insights que geram acao</h3>
          <p>
            Dashboards estrategicos para tomar decisoes rapidas e seguras.
          </p>
        </article>
        <article className="feature-card">
          <img src="/landing-collab.svg" alt="" aria-hidden="true" />
          <h3>Times alinhados</h3>
          <p>
            Comentarios, avaliacao e indicadores para manter todo mundo na mesma
            pagina.
          </p>
        </article>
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
        <button
          type="button"
          onClick={() => {
            onSelectTab("clients");
            scrollToTabs();
          }}
        >
          Conhecer agora
        </button>
      </div>
    </section>
  );
}

export default HomePage;
