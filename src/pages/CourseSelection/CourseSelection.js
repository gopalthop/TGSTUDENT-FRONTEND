import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { getUser } from "../../utils/auth";
import "./CourseSelection.css";

function CourseSelection() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Track if we are in guest mode or have a real user
  const user = getUser();
  const isGuest = localStorage.getItem("isGuest") === "true";

  const API_URL = process.env.REACT_APP_API_URL;

  useEffect(() => {
    // PROTECT ROUTE: Only redirect if NO user AND NOT a guest
    if (!user && !isGuest) {
      navigate("/login");
      return;
    }

    const fetchCourses = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/courses`);
        setCourses(res.data.courses || []);
      } catch (err) {
        console.error("Failed to load courses:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [API_URL, navigate, user, isGuest]);

  const handleCourseAction = (courseId) => {
    // In a full system, you'd check if this specific course is "Guest Friendly"
    navigate(`/course/${courseId}`);
  };

  if (loading) {
    return (
      <div className="home">
        <section className="courseSelection">
          <header className="hero">
            <h1>Loading your path...</h1>
          </header>
        </section>
      </div>
    );
  }

  return (
    <div className="home">
      <section className="courseSelection">
        <header className="hero">
          <h1>{isGuest ? "Sample Learning Path" : "My Learning Path"}</h1>
          <p>
            {isGuest 
              ? "Preview our courses. Progress will not be saved in Guest Mode." 
              : "Choose a course and continue your journey."}
          </p>
          
          {isGuest && (
            <button className="btn secondary" onClick={() => navigate("/register")}>
              Create Account to Save Progress
            </button>
          )}
        </header>

        <div className="courseGrid">
          {courses.length > 0 ? (
            courses.map((course) => (
              <div key={course._id} className="courseCard">
                <div className="courseMeta">
                  <span className="levelBadge">{course.level || "Beginner"}</span>
                  <span className="levelBadge">📚 {course.chaptersCount || 0} Chapters</span>
                </div>

                <h3>{course.title}</h3>
                <p>{course.desc || course.description}</p>

                {/* Hide progress bar for guests as it won't be accurate */}
                {!isGuest && course.progress > 0 && (
                  <div className="progressSection">
                    <div className="progressContainer">
                      <div
                        className="progressFill"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                    <small style={{ color: "#64748b" }}>
                      {course.progress}% Complete
                    </small>
                  </div>
                )}

                <button
                  className="btn primary"
                  style={{ marginTop: "20px", width: "100%" }}
                  onClick={() => handleCourseAction(course._id)}
                >
                  {isGuest ? "Try Sample" : (course.progress > 0 ? "Resume" : "Start")}
                </button>
              </div>
            ))
          ) : (
            <p className="no-data">No courses found. Check back later!</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default CourseSelection;