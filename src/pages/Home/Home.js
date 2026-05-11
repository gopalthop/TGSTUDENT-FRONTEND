import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { getUser } from "../../utils/auth";
import "./Home.css";

function Home() {
  const [stats, setStats] = useState({ totalNotes: 0, totalAttempts: 0 });
  const user = getUser(); // This will be null if not logged in

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_API_URL}/api/home/stats`)
      .then((res) => setStats(res.data))
      .catch(() => {});
  }, []);

  return (
    <div className="home">
      {/* HERO */}
      <div className="hero-section">
        <h1>TG Student</h1>
        <p>
          Prepare for ICET, CPGET and competitive exams with structured lessons and instant practice tests.
        </p>
        
        {/* WELCOME MESSAGE */}
        {user ? (
          <p className="welcome-msg">Welcome back, <strong>{user.name || user.email}</strong>!</p>
        ) : (
          <p className="guest-msg">Exploring as a <strong>Guest</strong>. Sign in to track your progress!</p>
        )}

        <p className="department">
          Govt. Degree College Hayathnagar — Department of Computer Science
        </p>
      </div>

      <div className="cta">
       

        <Link to="/pyq" className="btn primary">
          Start your Exam Practice
        </Link>

        <Link to="/chat" className="btn secondary">
          AI Chat
        </Link>

        {/* This stays visible for everyone so guests can browse courses */}
        <Link to="/courseSelection" className="btn secondary">
          Courses
        </Link>

        {/* ADMIN ONLY */}
        {user?.role === "admin" && (
          <>
            <Link to="/upload" className="btn admin-btn">
              Upload Knowledge
            </Link>
            <Link to="/library" className="btn admin-btn">
              Library
            </Link>
          </>
        )}
      </div>

      {/* STATS */}
      <section className="stats">
        <div className="stat-card">
          Documents: <span>{stats.totalNotes}</span>
        </div>
        <div className="stat-card">
          Tests Taken: <span>{stats.totalAttempts}</span>
        </div>
      </section>

      <footer className="footer">
        <p className="credit">Student Innovation Project</p>
        © 2026 AI Knowledge Assistant
      </footer>
    </div>
  );
}

export default Home;