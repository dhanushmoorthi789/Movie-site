import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import "../styles/Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        🎬 MovieHub
      </Link>

      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>


      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <NavLink
          to="/"
          onClick={() => setMenuOpen(false)}
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Home
        </NavLink>

        <NavLink
          to="/favorites"
          onClick={() => setMenuOpen(false)}
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Favorites
        </NavLink>
        
        <div className="theme-box">
          <ThemeToggle />
        </div>
       </div>
    </nav>
  );
}
