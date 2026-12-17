import { useEffect, useState } from "react";
import api from "./services/api";
import "./App.css";

const statuses = ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"];

function App() {
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "Applied",
    appliedDate: new Date().toISOString().slice(0, 10),
    notes: ""
  });
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");

  const loadApplications = async () => {
    try {
      const response = await api.get("/applications");
      setApplications(response.data);
      setError("");
    } catch {
      setError("Could not connect to the backend. Check that your server is running.");
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/applications/${editingId}`, form);
      } else {
        await api.post("/applications", form);
      }

      setForm({
        company: "",
        role: "",
        status: "Applied",
        appliedDate: new Date().toISOString().slice(0, 10),
        notes: ""
      });
      setEditingId(null);
      setError("");
      loadApplications();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save application.");
    }
  };

  const handleEdit = (application) => {
    setForm({
      company: application.company,
      role: application.role,
      status: application.status,
      appliedDate: application.appliedDate,
      notes: application.notes || ""
    });
    setEditingId(application._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this application?")) return;
    try {
      await api.delete(`/applications/${id}`);
      loadApplications();
    } catch {
      setError("Unable to delete application.");
    }
  };

  const visibleApplications = applications.filter((app) => {
    const matchesSearch =
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.role.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || app.status === filter;
    return matchesSearch && matchesFilter;
  });

  const count = (status) =>
    applications.filter((app) => app.status === status).length;

  return (
    <div className="app">
      <header className="topbar">
        <h1>Apply<span>Track</span></h1>
        <p>Your job search, organized.</p>
      </header>

      <main className="container">
        <section className="welcome">
          <div>
            <h2>Application Dashboard</h2>
            <p>Track your opportunities and stay on top of your career.</p>
          </div>
          <div className="total-badge">{applications.length} Applications</div>
        </section>

        {error && <p className="error">{error}</p>}

        <section className="stats">
          <div className="stat-card"><p>Total Applications</p><h2>{applications.length}</h2></div>
          <div className="stat-card"><p>Applied</p><h2>{count("Applied")}</h2></div>
          <div className="stat-card"><p>Interviews</p><h2>{count("Interview")}</h2></div>
          <div className="stat-card"><p>Selected</p><h2>{count("Selected")}</h2></div>
          <div className="stat-card"><p>Rejected</p><h2>{count("Rejected")}</h2></div>
        </section>

        <section className="panel">
          <h2>{editingId ? "Edit Application" : "Add New Application"}</h2>
          <form onSubmit={handleSubmit} className="application-form">
            <input name="company" placeholder="Company name" value={form.company} onChange={handleChange} required />
            <input name="role" placeholder="Job role" value={form.role} onChange={handleChange} required />
            <select name="status" value={form.status} onChange={handleChange}>
              {statuses.map((status) => <option key={status}>{status}</option>)}
            </select>
            <input type="date" name="appliedDate" value={form.appliedDate} onChange={handleChange} required />
            <textarea name="notes" placeholder="Notes (optional)" value={form.notes} onChange={handleChange} />
            <div className="form-actions">
              <button type="submit">{editingId ? "Update Application" : "Add Application"}</button>
              {editingId && (
                <button type="button" className="cancel-btn" onClick={() => {
                  setEditingId(null);
                  setForm({ company: "", role: "", status: "Applied", appliedDate: new Date().toISOString().slice(0, 10), notes: "" });
                }}>Cancel</button>
              )}
            </div>
          </form>
        </section>

        <section className="panel">
          <div className="list-heading">
            <div>
              <h2>Your Applications</h2>
              <p>Manage and review your job applications.</p>
            </div>
            <div className="filters">
              <input placeholder="Search company or role..." value={search} onChange={(e) => setSearch(e.target.value)} />
              <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option>All</option>
                {statuses.map((status) => <option key={status}>{status}</option>)}
              </select>
            </div>
          </div>

          {visibleApplications.length === 0 ? (
            <div className="empty">
              <h3>No applications found</h3>
              <p>Add an application above to start tracking your progress.</p>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Applied Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleApplications.map((app) => (
                    <tr key={app._id}>
                      <td><strong>{app.company}</strong></td>
                      <td>{app.role}</td>
                      <td><span className={`status ${app.status.toLowerCase()}`}>{app.status}</span></td>
                      <td>{app.appliedDate}</td>
                      <td className="actions">
                        <button className="edit-btn" onClick={() => handleEdit(app)}>Edit</button>
                        <button className="delete-btn" onClick={() => handleDelete(app._id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
      <footer>ApplyTrack · Stay organized. Get hired.</footer>
    </div>
  );
}

export default App;