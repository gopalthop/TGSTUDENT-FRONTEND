import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./QuestionManager.css";

function QuestionManager() {
  const { noteId } = useParams();
  const navigate = useNavigate();
  const API_URL = process.env.REACT_APP_API_URL;

  const [questions, setQuestions] = useState([]);
  const [editingId, setEditingId] = useState(null);
  
  // The 'Draft' state: stores changes before they are saved to the database
  const [editForm, setEditForm] = useState(null);

  /* ================= FETCH ================= */
  const fetchQuestions = useCallback(async () => {
    try {
      const res = await axios.get(`${API_URL}/api/questions/${noteId}`);
      setQuestions(res.data.questions);
    } catch (err) {
      console.error("Failed to load questions", err);
    }
  }, [API_URL, noteId]);

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  /* ================= DELETE ================= */
  const deleteQuestion = async (id) => {
    if (!window.confirm("Delete this question permanently?")) return;
    try {
      await axios.delete(`${API_URL}/api/questions/${id}`);
      fetchQuestions();
    } catch (err) {
      console.error(err);
    }
  };

  /* ================= EDIT LOGIC ================= */
  const startEdit = (q) => {
    setEditingId(q._id);
    // Initialize the draft form with all existing fields
    setEditForm({ ...q }); 
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm(null);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API_URL}/api/questions/${editingId}`, editForm);
      setEditingId(null);
      setEditForm(null);
      fetchQuestions(); // Refresh list to show updated data
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div className="managerPage">
      <div className="header">
        <button onClick={() => navigate("/library")} className="backBtn">← Library</button>
        <h2>Manage Questions</h2>
      </div>

      {questions.map((q) => (
        <div key={q._id} className="questionCard">
          {editingId === q._id ? (
            /* EDIT VIEW (The Merge: Your fields + AI logic) */
            <form onSubmit={handleUpdate} className="editForm">
              <label>Question:</label>
              <textarea
                value={editForm.question}
                onChange={(e) => setEditForm({ ...editForm, question: e.target.value })}
              />

              <label>Options:</label>
              {editForm.options.map((opt, i) => (
                <input
                  key={i}
                  value={opt}
                  onChange={(e) => {
                    const copy = [...editForm.options];
                    copy[i] = e.target.value;
                    setEditForm({ ...editForm, options: copy });
                  }}
                />
              ))}

              <label>Correct Answer:</label>
              <input
                value={editForm.correctAnswer}
                onChange={(e) => setEditForm({ ...editForm, correctAnswer: e.target.value })}
              />

              <label>Explanation:</label>
              <textarea
                value={editForm.explanation || ""}
                onChange={(e) => setEditForm({ ...editForm, explanation: e.target.value })}
              />

              <div className="actionGroup">
                <button type="submit" className="saveBtn">Save Changes</button>
                <button type="button" onClick={cancelEdit} className="cancelBtn">Cancel</button>
              </div>
            </form>
          ) : (
            /* DISPLAY VIEW */
            <div className="viewBox">
              <p className="questionText"><strong>Q:</strong> {q.question}</p>
              <ul className="optionsList">
                {q.options.map((o, i) => (
                  <li key={i} className={q.correctAnswer === o ? "correct" : ""}>
                    {o} {q.correctAnswer === o && "✓"}
                  </li>
                ))}
              </ul>
              {q.explanation && (
                <p className="explanation"><strong>Explanation:</strong> {q.explanation}</p>
              )}
              <div className="actions">
                <button onClick={() => startEdit(q)}>Edit</button>
                <button className="deleteBtn" onClick={() => deleteQuestion(q._id)}>Delete</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default QuestionManager;