import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./ChapterView.css";

const ChapterView = () => {
  const { chapterId } = useParams();
  
  const [blocks, setBlocks] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/lesson/${chapterId}`
        );
        const sorted = (res.data.blocks || []).sort(
          (a, b) => a.order - b.order
        );
        setBlocks(sorted);
      } catch (err) {
        console.error("Error fetching lesson:", err);
      }
    };

    fetchLesson();
    handleStreakAndXP();
  }, [chapterId]);

  const handleStreakAndXP = () => {
    const today = new Date().toDateString();
    const lastVisit = localStorage.getItem("lastVisit");
    let currentStreak = parseInt(localStorage.getItem("streak") || "0");

    if (lastVisit !== today) {
      currentStreak += 1;
      localStorage.setItem("streak", currentStreak);
      localStorage.setItem("lastVisit", today);
    }
    setStreak(currentStreak);
  };

  // --- Handlers ---
  const handleAnswer = (option) => {
    setSelected(option);
    setShowFeedback(true);

    if (option === blocks[currentIndex].correctAnswer) {
      setScore((prev) => prev + 1);
      setXp((prev) => prev + 10); 
    }
  };

  const handleNext = () => {
    setSelected(null);
    setShowFeedback(false);
    setCurrentIndex((prev) => prev + 1);
  };

  // NEW: Back Handler
  const handleBack = () => {
    if (currentIndex > 0) {
      setSelected(null);
      setShowFeedback(false);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  if (!blocks.length) return <p>Loading...</p>;

  if (currentIndex >= blocks.length) {
    return (
      <div className="home chapter-page">
        <div className="chapter-container featureCard">
          <h1>🎉 Completed!</h1>
          <h2>Score: {score} / {blocks.filter((b) => b.type === "MCQ").length}</h2>
          <h3>⚡ XP Earned: {xp}</h3>
          <h3>🔥 Current Streak: {streak} days</h3>
          <button className="btn primary mt-4" onClick={() => setCurrentIndex(0)}>Restart Chapter</button>
        </div>
      </div>
    );
  }

  const current = blocks[currentIndex];

  return (
    <div className="home chapter-page">
      <div className="chapter-container">
        
        {/* Progress Bar */}
        <div style={{ marginBottom: "20px" }}>
          <div style={{ height: "8px", background: "#e2e8f0", borderRadius: "10px" }}>
            <div
              style={{
                width: `${(currentIndex / blocks.length) * 100}%`,
                height: "100%",
                background: "#6366f1",
                borderRadius: "10px",
                transition: "width 0.3s ease"
              }}
            />
          </div>
        </div>

        {/* Stats Header */}
        <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
          <div className="featureCard">🔥 Streak: {streak} days</div>
          <div className="featureCard">⚡ XP: {xp}</div>
        </div>

        {/* Content Blocks */}
        {current.type === "TEXT" && (
          <div className="featureCard">
            <h2>📘 Learn</h2>
            <p>{current.content}</p>
            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              {currentIndex > 0 && (
                <button className="btn secondary" onClick={handleBack}>
                  ← Back
                </button>
              )}
              <button className="btn primary" onClick={handleNext}>
                Continue →
              </button>
            </div>
          </div>
        )}

        {current.type === "MCQ" && (
          <div className="featureCard">
            <h2>❓ Question</h2>
            <p>{current.question}</p>

            {current.options.map((opt, i) => {
              const isCorrect = opt === current.correctAnswer;
              const isSelected = selected === opt;

              return (
                <div key={i} style={{ margin: "10px 0" }}>
                  <button
                    className="btn"
                    style={{
                      width: "100%",
                      background: showFeedback && isCorrect
                          ? "#22c55e"
                          : showFeedback && isSelected
                          ? "#ef4444"
                          : "#f1f5f9",
                      color: showFeedback ? "#fff" : "#000",
                    }}
                    disabled={showFeedback}
                    onClick={() => handleAnswer(opt)}
                  >
                    {opt}
                  </button>
                </div>
              );
            })}

            <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
               {/* Show Back button even if feedback is not yet shown */}
               {currentIndex > 0 && (
                <button className="btn secondary" onClick={handleBack}>
                  ← Back
                </button>
              )}
              
              {showFeedback && (
                <button className="btn primary" onClick={handleNext}>
                  Next →
                </button>
              )}
            </div>

            {showFeedback && (
              <div style={{ marginTop: "15px", borderTop: "1px solid #e2e8f0", paddingTop: "15px" }}>
                <p>{selected === current.correctAnswer ? "✅ Correct!" : "❌ Wrong"}</p>
                <p style={{ color: "#64748b" }}>{current.explanation}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChapterView;