import { useEffect, useState } from "react";
import { getDepartments } from "../api/departmentsApi";
import DepartmentCard from "../components/DepartmentCard";

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getDepartments()
      .then(setDepartments)
      .catch(() => setError("Could not load departments."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="container">
      <header className="page-header">
        <h1>Faculties & Institutes</h1>
        <p>Discover our departments and their programs</p>
      </header>

      {loading && <p className="center">Loading...</p>}
      {error && <p className="error center">{error}</p>}

      <div className="grid">
        {departments.map((d) => (
          <DepartmentCard key={d.id} department={d} />
        ))}
      </div>
    </main>
  );
}