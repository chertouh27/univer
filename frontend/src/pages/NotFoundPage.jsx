import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="container narrow">
      <h1>404</h1>
      <p>This page does not exist.</p>
      <Link to="/" className="btn">Back to Home</Link>
    </main>
  );
}