import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">University Portal</Link>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/departments">Departments</NavLink>
        <NavLink to="/news">News</NavLink>

        {isAdmin ? (
          <>
            <NavLink to="/admin">Admin</NavLink>
            <button onClick={handleLogout} className="btn-link">Logout</button>
          </>
        ) : (
          <NavLink to="/login">Admin Login</NavLink>
        )}
      </nav>
    </header>
  );
}