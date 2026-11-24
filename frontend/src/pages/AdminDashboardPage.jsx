import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} from "../api/announcementsApi";
import { getDepartments } from "../api/departmentsApi";
import { useAuth } from "../context/AuthContext";

const emptyForm = { title: "", content: "", department_id: "" };

export default function AdminDashboardPage() {
  const [announcements, setAnnouncements] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleApiError = (err, fallback) => {
    // if the token is expired ..., go to login page
    if (err.response?.status === 401) {
      logout();
      navigate("/login");
      return;
    }
    setError(err.response?.data?.message || fallback);
  };

  const loadData = async () => {
    try {
      const [a, d] = await Promise.all([getAnnouncements(), getDepartments()]);
      setAnnouncements(a);
      setDepartments(d);
    } catch (err) {
      handleApiError(err, "Could not load data");
    }
  };

  useEffect(() => {
    loadData();
    
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      if (editingId) {
        await updateAnnouncement(editingId, form);
        setMessage("Announcement updated.");
      } else {
        await createAnnouncement(form);
        setMessage("Announcement added.");
      }
      setForm(emptyForm);
      setEditingId(null);
      loadData();
    } catch (err) {
      handleApiError(err, "Could not save announcement");
    }
  };

  const handleEdit = (a) => {
    setEditingId(a.id);
    setForm({
      title: a.title,
      content: a.content,
      department_id: a.department_id ?? "",
    });
    setMessage("");
    window.scrollTo(0, 0);
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this announcement?")) return;
    setError("");
    setMessage("");

    try {
      await deleteAnnouncement(id);
      setMessage("Announcement deleted.");
      loadData();
    } catch (err) {
      handleApiError(err, "Could not delete announcement");
    }
  };

  return (
    <main className="container">
      <h1>Admin Dashboard</h1>

      <section className="card form-card">
        <h2>{editingId ? "Edit announcement" : "Add announcement"}</h2>

        <form onSubmit={handleSubmit} className="form">
          <input
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
            required
          />
          <textarea
            name="content"
            placeholder="Content"
            rows="4"
            value={form.content}
            onChange={handleChange}
            required
          />
          <select name="department_id" value={form.department_id} onChange={handleChange}>
            <option value="">General (no department)</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>

          <div className="row">
            <button type="submit" className="btn">
              {editingId ? "Save changes" : "Add announcement"}
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
            )}
          </div>
        </form>

        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}
      </section>

      <h2>All announcements</h2>
      {announcements.length === 0 && <p>No announcements yet.</p>}

      <div className="list">
        {announcements.map((a) => (
          <div key={a.id} className="card list-item">
            <div>
              <h3>{a.title}</h3>
              <small>{a.department_name || "General"}</small>
            </div>
            <div className="row">
              <button className="btn btn-small" onClick={() => handleEdit(a)}>Edit</button>
              <button className="btn btn-small btn-danger" onClick={() => handleDelete(a.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}