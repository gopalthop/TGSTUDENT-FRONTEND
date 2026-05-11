import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Home from "./pages/Home/Home";

import Chat from "./pages/Chat/Chat";
import Library from "./pages/Library/Library";
import Practice from "./pages/Practice/Practice";
import Dashboard from "./pages/Dashboard/Dashboard";
import AddQuestion from "./pages/AddQuestion/AddQuestion";
import QuestionManager from "./pages/QuestionManager/QuestionManager";
import CourseSelection from "./pages/CourseSelection/CourseSelection";
import CourseSyllabus from "./pages/CourseSyllabus/CourseSyllabus";
import ChapterView from "./pages/ChapterView/ChapterView";
import AdminDashboard from "./pages/AdminDashboard";
import PYQ from "./pages/PYQ/PYQ";

import Navbar from "./components/Navbar/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
          {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<AdminDashboard />} />
       
        <Route path="/chat" element={<Chat />} />
        <Route path="/library" element={<Library />} />
        <Route path="/practice/:noteId" element={<Practice />} />
        <Route path="/add-question/:noteId" element={<AddQuestion />} />
        <Route path="/manage/:noteId" element={<QuestionManager />} />
        <Route path="/courseselection" element={<CourseSelection/>}/>
        <Route path="/course/:courseId" element={<CourseSyllabus />} />
        <Route path="/course/:courseId/chapter/:chapterId" element={<ChapterView />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/pyq" element={<PYQ />} />
      </Routes>
    </>
  );
}

export default App;