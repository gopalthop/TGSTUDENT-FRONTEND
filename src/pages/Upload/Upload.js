import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import "./Upload.css";

function Upload() {
  const API_URL = process.env.REACT_APP_API_URL;

  /* ===========================
      STATE MANAGEMENT
  =========================== */
  // Basic Document Info
  const [text, setText] = useState("");
  const [title, setTitle] = useState("");
  const [exam, setExam] = useState("");
  const [subject, setSubject] = useState("");
  const [type, setType] = useState("");
  const [year, setYear] = useState("");

  // Dynamic Exam States
  const [existingExams, setExistingExams] = useState([]);
  const [isNewExam, setIsNewExam] = useState(false);

  // Course System States (For Uploading)
  const [courses, setCourses] = useState([]);
  const [chapters, setChapters] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedChapter, setSelectedChapter] = useState("");

  // Admin States (For Creating New Courses/Chapters)
  const [adminCourse, setAdminCourse] = useState("");
  const [newCourseTitle, setNewCourseTitle] = useState("");
  const [newChapterTitle, setNewChapterTitle] = useState("");

  const [loading, setLoading] = useState(false);
  const [fileLoading, setFileLoading] = useState(false);

  /* ===========================
      DATA FETCHING
  =========================== */
  const fetchExams = useCallback(async () => {
    try {
      const res = await axios.get(`${API_URL}/api/notes`);
      const unique = [...new Set(res.data.notes.map((n) => n.exam).filter(Boolean))];
      setExistingExams(unique);
    } catch (err) {
      console.error("Failed to load exams", err);
    }
  }, [API_URL]);

  const fetchCourses = useCallback(async () => {
    try {
      const res = await axios.get(`${API_URL}/api/courses`);
      setCourses(res.data.courses || []);
    } catch (err) {
      console.error("Failed to load courses", err);
    }
  }, [API_URL]);

  const fetchChapters = async (courseId) => {
    if (!courseId) return;
    try {
      const res = await axios.get(`${API_URL}/api/chapters/${courseId}`);
      setChapters(res.data.chapters || []);
    } catch (err) {
      console.error("Failed to load chapters", err);
    }
  };

  useEffect(() => {
    fetchExams();
    fetchCourses();
  }, [fetchExams, fetchCourses]);

  /* ===========================
      ADMIN ACTIONS
  =========================== */
  const handleCreateCourse = async () => {
    if (!newCourseTitle) return alert("Enter course title");
    try {
      await axios.post(`${API_URL}/api/courses`, { title: newCourseTitle });
      alert("Course created ✅");
      setNewCourseTitle("");
      fetchCourses();
    } catch {
      alert("Failed to create course");
    }
  };

  const handleCreateChapter = async () => {
    if (!newChapterTitle || !adminCourse) return alert("Select course + enter chapter title");
    try {
      await axios.post(`${API_URL}/api/chapters`, {
        title: newChapterTitle,
        courseId: adminCourse,
      });
      alert("Chapter created ✅");
      setNewChapterTitle("");
      if (adminCourse === selectedCourse) fetchChapters(selectedCourse); // Refresh if currently viewing
    } catch {
      alert("Failed to create chapter");
    }
  };

  /* ===========================
      UPLOAD HANDLERS
  =========================== */
  const handleTextUpload = async () => {
    if (!text || !exam || !type) return alert("Please fill required fields (Exam, Type, and Text)");
    if (type === "course" && !selectedChapter) return alert("Select chapter for course upload");

    setLoading(true);
    try {
      await axios.post(`${API_URL}/api/upload`, {
        title, text, exam, subject, type, year,
        chapterId: type === "course" ? selectedChapter : null
      });
      alert("Knowledge saved ✅");
      setText("");
      setTitle("");
      fetchExams();
    } catch {
      alert("Upload failed");
    }
    setLoading(false);
  };

  const handleFileUpload = async (e, endpoint) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validation
    if (endpoint.includes("pdf") && file.type !== "application/pdf") return alert("Please upload a PDF");
    if (!exam || !type) return alert("Select/Enter Exam & Type first");
    if (type === "course" && !selectedChapter) return alert("Select chapter first");

    setFileLoading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title || file.name);
    formData.append("exam", exam);
    formData.append("subject", subject.trim().toLowerCase());
    formData.append("type", type);
    formData.append("year", year);

    if (type === "course") formData.append("chapterId", selectedChapter);

    try {
      await axios.post(`${API_URL}/${endpoint}`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert("Upload successful ✅");
      fetchExams();
    } catch {
      alert("Upload failed");
    }
    setFileLoading(false);
  };

  return (
    <div className="uploadPage">
      <section className="pageCenter">
        <h1 className="pageTitle">Upload Knowledge</h1>

        {/* ---------- ADMIN PANEL (From B) ---------- */}
        <div className="featureCard">
          <h3>Course Infrastructure</h3>
          <div className="input-group">
            <input
              placeholder="New Course Title"
              value={newCourseTitle}
              onChange={(e) => setNewCourseTitle(e.target.value)}
            />
            <button className="primaryBtn" onClick={handleCreateCourse}>Create Course</button>
          </div>

          <div className="input-group" style={{ marginTop: "20px" }}>
            <select value={adminCourse} onChange={(e) => setAdminCourse(e.target.value)}>
              <option value="">Select Course to add Chapter</option>
              {courses.map((c) => (
                <option key={c._id} value={c._id}>{c.title}</option>
              ))}
            </select>
            <input
              placeholder="New Chapter Title"
              value={newChapterTitle}
              onChange={(e) => setNewChapterTitle(e.target.value)}
            />
            <button className="primaryBtn" onClick={handleCreateChapter}>Create Chapter</button>
          </div>
        </div>

        {/* ---------- MAIN UPLOAD FORM (From A) ---------- */}
        <div className="glassBox">
          <h3>Document Details</h3>

          <div className="input-group">
            <label>Title</label>
            <input
              placeholder="Enter document title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Exam Name</label>
            {!isNewExam ? (
              <select 
                value={exam} 
                onChange={(e) => e.target.value === "ADD_NEW" ? (setIsNewExam(true), setExam("")) : setExam(e.target.value)}
              >
                <option value="">Select Existing Exam</option>
                {existingExams.map((ex) => <option key={ex} value={ex}>{ex}</option>)}
                <option value="ADD_NEW" style={{fontWeight: 'bold', color: '#6c63ff'}}>+ Add New Exam Name</option>
              </select>
            ) : (
              <div style={{display: 'flex', gap: '10px'}}>
                <input
                  placeholder="Type new exam name"
                  value={exam}
                  onChange={(e) => setExam(e.target.value)}
                  autoFocus
                />
                <button className="secondaryBtn" onClick={() => setIsNewExam(false)}>List</button>
              </div>
            )}
          </div>

          <div className="input-group">
            <label>Subject</label>
            <input
              placeholder="e.g. Computer Science"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Content Type</label>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">Select Type</option>
              <option value="notes">Notes</option>
              <option value="pyq">PYQ</option>
              <option value="mock">Mock Test</option>
              <option value="course">Course Content 🚀</option>
            </select>
          </div>

          {/* Conditional Course UI */}
          {type === "course" && (
            <div className="course-selection-box" style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', marginBottom: '15px' }}>
              <div className="input-group">
                <label>Select Course</label>
                <select value={selectedCourse} onChange={(e) => { setSelectedCourse(e.target.value); fetchChapters(e.target.value); }}>
                  <option value="">Select Course</option>
                  {courses.map((c) => <option key={c._id} value={c._id}>{c.title}</option>)}
                </select>
              </div>
              <div className="input-group">
                <label>Select Chapter</label>
                <select value={selectedChapter} onChange={(e) => setSelectedChapter(e.target.value)}>
                  <option value="">Select Chapter</option>
                  {chapters.map((ch) => <option key={ch._id} value={ch._id}>{ch.title}</option>)}
                </select>
              </div>
            </div>
          )}

          <div className="input-group">
            <label>Year</label>
            <input type="number" placeholder="2024" value={year} onChange={(e) => setYear(e.target.value)} />
          </div>

          <hr />
          <h3>Content Source</h3>
          <textarea
            className="textArea"
            placeholder="Paste text notes here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <button className="primaryBtn" onClick={handleTextUpload} disabled={loading}>
            {loading ? "Saving..." : "Save Text Entry"}
          </button>

          <div className="upload-divider"><span>OR UPLOAD FILE</span></div>

          <div className="file-section">
            <label>PDF (AI Extraction)</label>
            <input type="file" accept=".pdf" onChange={(e) => handleFileUpload(e, "api/upload-pdf")} />
            
            <label style={{marginTop: '15px'}}>Excel (Question Bank)</label>
            <input type="file" accept=".xlsx,.xls" onChange={(e) => handleFileUpload(e, "api/upload-excel")} />
          </div>

          {fileLoading && <p className="loading-text">🚀 Processing file, please wait...</p>}
        </div>
      </section>
    </div>
  );
}

export default Upload;