import React, { useEffect } from "react";
import Upload from "./Upload/Upload";
import { getUser } from "../utils/auth";

function AdminDashboard() {

  useEffect(() => {
    const user = getUser();

    if (!user || user.role !== "admin") {
      window.location.href = "/login";
    }
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <h1>Admin Panel</h1>
        <p>Manage courses, chapters and content</p>
      </section>

      {/* REUSE YOUR EXISTING UPLOAD SYSTEM */}
      <Upload />
    </div>
  );
}

export default AdminDashboard;