import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // Use navigate for smoother UX
import "./Login.css";

function Login() {
  const API_URL = process.env.REACT_APP_API_URL;
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    if (!email || !password) return setError("Please fill all fields");

    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/api/login`, { email, password });

      // Save Auth Data
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Redirect based on role
      if (res.data.user.role === "admin") {
        navigate("/upload");
      } else {
        navigate("/");
      }
      
      // Optional: If you use a context/state for auth, refresh it here
      window.location.reload(); 
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  /* ================= GUEST ACCESS LOGIC ================= */
  const enterAsGuest = () => {
    // Clear any old data
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    
    // Set a guest flag so Home.js knows how to greet them
    localStorage.setItem("isGuest", "true");
    
    // Send them to the public courses area
    navigate("/courseSelection");
  };

  return (
    <div className="home authContainer">
      <div className="authCard">
        <h2>Login</h2>

        {error && <p className="authError">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleLogin()}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleLogin()}
        />

        <button className="btn primary" onClick={handleLogin} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* GUEST MODE BUTTON */}
        <button className="btn secondary guest-btn" onClick={enterAsGuest}>
          Try as Guest (Take a Sample Test)
        </button>

        <div className="authLink">
          <p>
            Don’t have an account?{" "}
            <span onClick={() => navigate("/register")}>Register</span>
          </p>
          <p
            className="forgot-pwd"
            onClick={() => navigate("/forgot-password")}
          >
            Forgot Password?
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;