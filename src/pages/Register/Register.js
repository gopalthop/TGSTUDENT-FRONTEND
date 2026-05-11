import React, { useState } from "react";
import axios from "axios";
import "./Register.css";

function Register() {
  const API_URL = process.env.REACT_APP_API_URL;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
   const [name, setName] = useState("");
const [dob, setDob] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async () => {
    setError("");
    setSuccess("");

    if (!email || !password) {
      return setError("All fields required");
    }

    if (password.length < 6) {
      return setError("Password must be at least 6 characters");
    }

    setLoading(true);

    try {
      await axios.post(`${API_URL}/api/register`, {
        name,
        dob,
        email,
        password,
      });

      setSuccess("Account created! Please login.");
      setEmail("");
      setPassword("");

    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed"
      );
    }

    setLoading(false);
  };

  return (
    <div className="home authContainer">
  <div className="authCard">

    <h2>Register</h2>

    {error && <p className="authError">{error}</p>}
    {success && <p className="authSuccess">{success}</p>}

    <input
      placeholder="Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />

    <input
  placeholder="Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
<input
  type="date"
  value={dob}
  onChange={(e) => setDob(e.target.value)}
/>

    <input
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />

    <button className="btn primary" onClick={handleRegister}>
      {loading ? "Creating..." : "Register"}
    </button>

    <div className="authLink">
      Already have an account?{" "}
      <span onClick={() => (window.location.href = "/login")}>
        Login
      </span>
    </div>

  </div>
</div>
  );
}

export default Register;