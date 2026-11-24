export default function DepartmentCard({ department }) {
  return (
    <div className="card">
      <h3>{department.name}</h3>
      <p>{department.description}</p>
    </div>
  );
}