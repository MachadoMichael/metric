import { apiClient } from "./api";

export const clientService = {
  list: () => apiClient.get("/clients"),
  get: (id) => apiClient.get(`/clients/${id}`),
  create: (data) => apiClient.post("/clients", data),
  update: (id, data) => apiClient.put(`/clients/${id}`, data),
  delete: (id) => apiClient.delete(`/clients/${id}`),
};

export const employeeService = {
  list: () => apiClient.get("/employees"),
  get: (id) => apiClient.get(`/employees/${id}`),
  create: (data) => apiClient.post("/employees", data),
  update: (id, data) => apiClient.put(`/employees/${id}`, data),
  delete: (id) => apiClient.delete(`/employees/${id}`),
};

export const ticketService = {
  list: () => apiClient.get("/tickets"),
  listCompletedWithoutEvaluation: () =>
    apiClient.get("/tickets/completed-without-evaluation"),
  get: (id) => apiClient.get(`/tickets/${id}`),
  create: (data) => apiClient.post("/tickets", data),
  assign: (id, employeeId) =>
    apiClient.post(`/tickets/${id}/assign`, { employee_id: employeeId }),
  unassign: (id, employeeId) =>
    apiClient.post(`/tickets/${id}/unassign`, { employee_id: employeeId }),
  start: (id) => apiClient.post(`/tickets/${id}/start`, {}),
  complete: (id, description) =>
    apiClient.post(`/tickets/${id}/complete`, { description }),
  evaluate: (id, clientId, rating, comment) =>
    apiClient.post(`/tickets/${id}/evaluation`, {
      client_id: clientId,
      rating,
      comment,
    }),
};

export const analyticsService = {
  avgResolutionTime: () => apiClient.get("/analytics/avg-resolution-time"),
  employeeProductivity: (startAt, endAt) =>
    apiClient.get(
      `/analytics/employee-productivity?start_at=${startAt}&end_at=${endAt}`,
    ),
  meanHandlingTime: () => apiClient.get("/analytics/mean-handling-time"),
  employeeSpecialization: () =>
    apiClient.get("/analytics/employee-specialization"),
  clientSatisfaction: () => apiClient.get("/analytics/client-satisfaction"),
  bottlenecks: () => apiClient.get("/analytics/bottlenecks"),
  ticketLifecycle: () => apiClient.get("/analytics/ticket-lifecycle"),
};

export const healthService = {
  get: () => apiClient.get("/health"),
};
