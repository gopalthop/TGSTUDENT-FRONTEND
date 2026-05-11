import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./CourseSyllabus.css";

function CourseSyllabus() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ===========================
     FETCH CHAPTERS
  =========================== */
  useEffect(() => {
    const fetchChapters = async () => {
      try {
        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/chapters/${courseId}`
        );

        setChapters(res.data.chapters || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchChapters();
  }, [courseId]);

  return (
    <div className="home">
      <div className="syllabusContainer">

        <header className="hero">
          <h1>Course Syllabus</h1>
          <p>Select a chapter to start learning</p>
        </header>

        {loading ? (
          <p>Loading chapters...</p>
        ) : (
          <div className="chapterList">

            {chapters.length === 0 ? (
              <p>No chapters available</p>
            ) : (
              chapters.map((ch, index) => (
                <div
                  key={ch._id}
                  className="chapterRow"
                  onClick={() =>
                    navigate(`/course/${courseId}/chapter/${ch._id}`)
                  }
                >
                  <div className="chapterInfo">
                    <span className="chapterNumber">{index + 1}</span>
                    <h3>{ch.title}</h3>
                  </div>

                  <div className="chapterStatus">
                    <button className="btn primary">
                      Start
                    </button>
                  </div>
                </div>
              ))
            )}

          </div>
        )}
      </div>
    </div>
  );
}

export default CourseSyllabus;