import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAnnouncements } from "../api/announcementsApi";
import AnnouncementCard from "../components/AnnouncementCard";

export default function HomePage() {
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getAnnouncements()
      .then((data) => setRecent(data.slice(0, 3)))
      .catch(() => setError("Could not load announcements."));
  }, []);

  return (
    <main className="container">
      <section className="hero">
        <h1>Welcome to Our University</h1>
        <p>Discover our departments and stay up to date with the latest news.</p>
        <Link to="/departments" className="btn">Explore Departments</Link>
      </section>

      <section>
        <h2>Recent Announcements</h2>
        {error && <p className="error">{error}</p>}
        {!error && recent.length === 0 && <p>No announcements yet.</p>}
        <div className="grid">
          {recent.map((a) => (
            <AnnouncementCard key={a.id} announcement={a} />
          ))}
        </div>
      </section>
    </main>
  );
}