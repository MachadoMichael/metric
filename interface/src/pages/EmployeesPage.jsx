import { useEffect, useState, useMemo } from "react";
import { employeeService } from "../services";

const initialForm = { name: "", email: "", hired_at: "", active: true };

function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [filterActive, setFilterActive] = useState("all");

  const filteredEmployees = useMemo(() => {
    if (filterActive === "active") {
      return employees.filter((emp) => emp.active);
    } else if (filterActive === "inactive") {
      return employees.filter((emp) => !emp.active);
    }
    return employees;
  }, [employees, filterActive]);

  const loadEmployees = async () => {
    try {
      const rows = await employeeService.list();
      if (Array.isArray(rows)) {
        setEmployees(rows);
        setMessage(null);
        return;
      }
      setEmployees([]);
      setMessage("Employee list is unavailable. Check the API response format.");
    } catch (err) {
      setMessage(`Error loading employees: ${err.message}`);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage(null);

    if (!form.name || !form.email) {
      setMessage("Please fill in all required fields");
      return;
    }

    try {
      if (editingId) {
        await employeeService.update(editingId, {
          name: form.name,
          email: form.email,
          active: form.active,
        });
        setMessage(`Employee updated: ${form.name}`);
        setEditingId(null);
      } else {
        const response = await employeeService.create({
          name: form.name,
          email: form.email,
        });
        setMessage(`Employee created: ${response.id}`);
      }
      setForm(initialForm);
      await loadEmployees();
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    }
  };

  const startEdit = (employee) => {
    setForm({
      name: employee.name,
      email: employee.email,
      hired_at: employee.hired_at,
      active: employee.active,
    });
    setEditingId(employee.id);
    setMessage(null);
  };

  const cancelEdit = () => {
    setForm(initialForm);
    setEditingId(null);
    setMessage(null);
  };

  const deleteEmployee = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        await employeeService.delete(id);
        setMessage("Employee deleted successfully!");
        await loadEmployees();
      } catch (err) {
        setMessage(`Error deleting employee: ${err.message}`);
      }
    }
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Employees</h2>
        <button type="button" onClick={loadEmployees} className="secondary">
          Refresh
        </button>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <h3>{editingId ? "Edit Employee" : "Create New Employee"}</h3>
        <div className="form-row">
          <div className="field">
            <label htmlFor="emp-name">Name *</label>
            <input
              id="emp-name"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Enter employee name"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="emp-email">Email *</label>
            <input
              id="emp-email"
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm({ ...form, email: event.target.value })
              }
              placeholder="Enter employee email"
              required
            />
          </div>
        </div>

        {editingId && (
          <div className="field checkbox-field">
            <label htmlFor="emp-active">
              <input
                id="emp-active"
                type="checkbox"
                checked={form.active}
                onChange={(event) =>
                  setForm({ ...form, active: event.target.checked })
                }
              />
              Active
            </label>
          </div>
        )}

        <div className="form-actions">
          <button type="submit" className="primary">
            {editingId ? "Update Employee" : "Create Employee"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="secondary"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {message && (
        <div className={`message ${message.includes("Error") ? "error" : "success"}`}>
          {message}
        </div>
      )}

      <div className="filter-section">
        <label htmlFor="emp-filter">Filter:</label>
        <select
          id="emp-filter"
          value={filterActive}
          onChange={(e) => setFilterActive(e.target.value)}
        >
          <option value="all">All Employees</option>
          <option value="active">Active Only</option>
          <option value="inactive">Inactive Only</option>
        </select>
      </div>

      <div className="employees-grid">
        {filteredEmployees.length === 0 && (
          <p className="empty-state">No employees found.</p>
        )}
        {filteredEmployees.map((employee) => (
          <div key={employee.id} className="employee-card">
            <div className="employee-avatar">
              {getInitials(employee.name)}
            </div>
            <div className="employee-info">
              <h4>{employee.name}</h4>
              <p className="email">{employee.email}</p>
              <p className="hired-date">
                Hired: {new Date(employee.hired_at).toLocaleDateString()}
              </p>
              <div className="employee-status">
                <span
                  className={`status-badge ${
                    employee.active ? "active" : "inactive"
                  }`}
                >
                  {employee.active ? "Active" : "Inactive"}
                </span>
              </div>
            </div>
            <div className="employee-actions">
              <button
                onClick={() => startEdit(employee)}
                className="secondary small"
              >
                Edit
              </button>
              <button
                onClick={() => deleteEmployee(employee.id)}
                className="danger small"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default EmployeesPage;
