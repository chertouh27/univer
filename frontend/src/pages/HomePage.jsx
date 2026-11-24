import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDepartments } from "../api/departmentsApi";
import { getAnnouncements } from "../api/announcementsApi";
import DepartmentCard from "../components/DepartmentCard";
import AnnouncementCard from "../components/AnnouncementCard";

export default function HomePage() {
  const [departments, setDepartments] = useState([]);
  const [news, setNews] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getDepartments(), getAnnouncements()])
      .then(([d, a]) => {
        setDepartments(d.slice(0, 3));
        setNews(a.slice(0, 3));
      })
      .catch(() => setError("Could not load content from the server."));
  }, []);

  return (
    <>
      <section
        className="hero"
        style={{ backgroundImage: "url(/images/hero.png)" }}
      >
        <div className="hero-content">
          <h1>Empowering Knowledge. Shaping Futures.</h1>
          <p>
            Empowering knowledge and shaping futures through academic
            excellence and innovation.
          </p>
          <Link to="/departments" className="btn btn-light">
            Explore Our Faculties →
          </Link>
        </div>
      </section>

      <main className="container">
        {error && <p className="error center">{error}</p>}

        <section className="section">
          <h2>Faculties & Institutes</h2>
          <div className="grid">
            {departments.map((d) => (
              <DepartmentCard key={d.id} department={d} />
            ))}
          </div>
          <div className="center-btn">
            <Link to="/departments" className="btn">View all</Link>
          </div>
        </section>

        <section className="section">
          <h2>News & Events</h2>
          <p className="center">Stay informed of the latest news</p>
          <div className="grid">
            {news.map((a) => (
              <AnnouncementCard key={a.id} announcement={a} />
            ))}
          </div>
          <div className="center-btn">
            <Link to="/news" className="btn">More News →</Link>
          </div>
        </section>
      </main>
    </>
  );
}