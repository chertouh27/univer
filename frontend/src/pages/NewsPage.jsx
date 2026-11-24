import { useEffect, useState } from "react";
import { getAnnouncements } from "../api/announcementsApi";
import { getDepartments } from "../api/departmentsApi";
import AnnouncementCard from "../components/AnnouncementCard";

export default function NewsPage() {
  const [announcements, setAnnouncements] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getAnnouncements(), getDepartments()])
      .then(([a, d]) => {
        setAnnouncements(a);
        setDepartments(d);
      })
      .catch(() => setError("Could not load news."))
      .finally(() => setLoading(false));
  }, []);

  const visible =
    filter === "all"
      ? announcements
      : announcements.filter((a) => String(a.department_id) === filter);

  return (
    <main className="container">
      <h1>News and Announcements</h1>

      <label>
        Filter by department:{" "}
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>
      </label>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && visible.length === 0 && <p>No announcements found.</p>}

      <div className="grid">
        {visible.map((a) => (
          <AnnouncementCard key={a.id} announcement={a} />
        ))}
      </div>
    </main>
  );
}