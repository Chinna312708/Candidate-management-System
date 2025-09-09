import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";

import "./App.css";
import CandidateList from "./components/CandidateList/CandidateList";
import CandidateForm from "./components/CandidateForm/CandidateForm";

function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="navbar">
          <NavLink to="/" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Home
          </NavLink>
          <NavLink to="/add" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Add Candidate
          </NavLink>
        </nav>

        <h1 className="app-title" style={{ textAlign: "center", marginTop: 16 }}>
          Candidate Management
        </h1>

        <Routes>
          <Route path="/" element={<CandidateList />} />
          <Route path="/add" element={<CandidateForm />} />
          <Route path="/edit/:id" element={<CandidateForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
