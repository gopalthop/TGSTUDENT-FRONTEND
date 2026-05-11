import React, { useState } from "react";
import axios from "axios";

function ForgotPassword() {
  const API_URL = process.env.REACT_APP_API_URL;

  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleReset = async () => {
    try {
      await axios.post(`${API_URL}/api/forgot-password`, {
        email,
        dob,
        newPassword
      });

      alert("Password reset successful ✅");
      window.location.href = "/login";

    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  return (
    <div className="home authContainer">
      <div className="authCard">
        <h2>Reset Password</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
        />

        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <button className="btn primary" onClick={handleReset}>
          Reset Password
        </button>
      </div>
    </div>
  );
}

export default ForgotPassword;