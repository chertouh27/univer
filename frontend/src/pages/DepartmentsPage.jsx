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
      <h1>Departments</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      <div className="grid">
        {departments.map((d) => (
          <DepartmentCard key={d.id} department={d} />
        ))}
      </div>
    </main>
  );
}