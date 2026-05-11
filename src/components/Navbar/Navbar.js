import React, { useState } from "react";
import { Link } from "react-router-dom";
import { getUser, logout } from "../../utils/auth";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const user = getUser();

  return (
    <nav className="navbar">
      <div className="logo">TG STUDENT</div>

      <div className={`navLinks ${menuOpen ? "active" : ""}`}>

        <Link to="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>

        <Link to="/chat" onClick={() => setMenuOpen(false)}>
          Chat
        </Link>

        <Link to="/dashboard" onClick={() => setMenuOpen(false)}>
          EXAM PRACTICE
        </Link>

        {/* ADMIN ONLY */}
        {user?.role === "admin" && (
          <Link to="/upload" onClick={() => setMenuOpen(false)}>
            Upload
          </Link>
        )}

        {/* USER NOT LOGGED IN */}
        {!user && (
          <>
            <Link to="/login" onClick={() => setMenuOpen(false)}>
              Login
            </Link>

            <Link to="/register" onClick={() => setMenuOpen(false)}>
              Register
            </Link>
          </>
        )}

        {/* USER LOGGED IN */}
        {user && (
          <div className="userSection">
            <span className="userName">
              👋 {user.name || user.email}
            </span>

            <button
              className="logoutBtn"
              onClick={logout}
            >
              Logout
            </button>
          </div>
        )}

      </div>

      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}

export default Navbar;