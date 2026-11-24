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
      <Link to="/" className="brand">
        <img src="/images/logo.png" alt="University logo" />
        <span>
          UNIVERSITY M'HAMED
          <br />
          BOUGARA - BOUMERDES
        </span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/departments">Faculties</NavLink>
        <NavLink to="/news">News</NavLink>
        {isAdmin ? (
          <>
            <NavLink to="/admin">Admin</NavLink>
            <button onClick={handleLogout} className="btn-link">
              Logout
            </button>
          </>
        ) : (
          <NavLink to="/login">Admin Login</NavLink>
        )}
      </nav>

      {/* <div className="nav-right">
        <span>🌐 EN ▾</span>
      </div> */}
    </header>
  );
}