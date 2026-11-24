export default function AnnouncementCard({ announcement }) {
  return (
    <div className="card">
      <h3>{announcement.title}</h3>
      <small>
        {announcement.department_name || "General"} ·{" "}
        {new Date(announcement.created_at).toLocaleDateString()}
      </small>
      <p>{announcement.content}</p>
    </div>
  );
}