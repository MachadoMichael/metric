import { useEffect, useState } from "react";
import { analyticsService } from "../services";

function AnalyticsDashboardPage() {
  const [analytics, setAnalytics] = useState({
    avgResolutionTime: null,
    meanHandlingTime: null,
    clientSatisfaction: null,
    ticketLifecycle: null,
  });

  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      setErrors({});

      // Load each analytics endpoint separately with individual error handling
      try {
        const avgRT = await analyticsService.avgResolutionTime();
        setAnalytics((prev) => ({ ...prev, avgResolutionTime: avgRT }));
      } catch (err) {
        console.error("Error loading avg resolution time:", err);
        setErrors((prev) => ({ ...prev, avgResolutionTime: err.message }));
      }

      try {
        const mht = await analyticsService.meanHandlingTime();
        setAnalytics((prev) => ({ ...prev, meanHandlingTime: mht }));
      } catch (err) {
        console.error("Error loading mean handling time:", err);
        setErrors((prev) => ({ ...prev, meanHandlingTime: err.message }));
      }

      try {
        const cs = await analyticsService.clientSatisfaction();
        setAnalytics((prev) => ({ ...prev, clientSatisfaction: cs }));
      } catch (err) {
        console.error("Error loading client satisfaction:", err);
        setErrors((prev) => ({ ...prev, clientSatisfaction: err.message }));
      }

      try {
        const tl = await analyticsService.ticketLifecycle();
        setAnalytics((prev) => ({ ...prev, ticketLifecycle: tl }));
      } catch (err) {
        console.error("Error loading ticket lifecycle:", err);
        setErrors((prev) => ({ ...prev, ticketLifecycle: err.message }));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  if (loading) {
    return (
      <section className="panel">
        <div className="panel-header">
          <h2>Analytics Dashboard</h2>
        </div>
        <p>Loading analytics...</p>
      </section>
    );
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>📊 Analytics Dashboard</h2>
        <button type="button" onClick={loadAnalytics} className="secondary">
          🔄 Refresh
        </button>
      </div>

      <div className="analytics-grid">
        {/* Avg Resolution Time */}
        <div className="analytics-section">
          <h3>⏱️ Average Resolution Time</h3>
          {errors.avgResolutionTime ? (
            <div className="message error">{errors.avgResolutionTime}</div>
          ) : analytics.avgResolutionTime &&
            analytics.avgResolutionTime.length > 0 ? (
            <div className="metrics-container">
              {analytics.avgResolutionTime.map((item, idx) => (
                <div key={idx} className="metric-card">
                  <h4>{item.ticket_type || item.type || "Type"}</h4>
                  <div className="metric-value">
                    {item.avg_duration || item.duration || "N/A"} hours
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state">No data available</p>
          )}
        </div>

        {/* Mean Handling Time */}
        <div className="analytics-section">
          <h3>🕐 Mean Handling Time</h3>
          {errors.meanHandlingTime ? (
            <div className="message error">{errors.meanHandlingTime}</div>
          ) : analytics.meanHandlingTime &&
            analytics.meanHandlingTime.length > 0 ? (
            <div className="metrics-container">
              {analytics.meanHandlingTime.map((item, idx) => (
                <div key={idx} className="metric-card">
                  <h4>{item.employee_name || item.name || "Employee"}</h4>
                  <div className="metric-value">
                    {item.avg_handling_time || item.avg_time || "N/A"} hours
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state">No data available</p>
          )}
        </div>

        {/* Client Satisfaction */}
        <div className="analytics-section">
          <h3>⭐ Client Satisfaction</h3>
          {errors.clientSatisfaction ? (
            <div className="message error">{errors.clientSatisfaction}</div>
          ) : analytics.clientSatisfaction &&
            analytics.clientSatisfaction.length > 0 ? (
            <div className="metrics-container">
              {analytics.clientSatisfaction.map((item, idx) => (
                <div key={idx} className="metric-card">
                  <h4>{item.employee_name || item.name || "Employee"}</h4>
                  <div className="metric-value">
                    {item.avg_rating || item.rating || "N/A"} / 5.0
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state">No data available</p>
          )}
        </div>

        {/* Ticket Lifecycle */}
        <div className="analytics-section">
          <h3>📋 Ticket Lifecycle</h3>
          {errors.ticketLifecycle ? (
            <div className="message error">{errors.ticketLifecycle}</div>
          ) : analytics.ticketLifecycle &&
            analytics.ticketLifecycle.length > 0 ? (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Count</th>
                  <th>Avg Duration (hours)</th>
                </tr>
              </thead>
              <tbody>
                {analytics.ticketLifecycle.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.status || "N/A"}</td>
                    <td>{item.ticket_count || item.count || 0}</td>
                    <td>{item.avg_duration || item.duration || "N/A"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="empty-state">No data available</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default AnalyticsDashboardPage;
