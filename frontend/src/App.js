import React from "react";
import "./App.css";
import CandidateList from "./components/CandidateList/CandidateList";
import CandidateForm from "./components/CandidateForm/CandidateForm";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: 16 }}>Candidate Management</h1>

      {/* Form to add a new candidate */}
      <CandidateForm />

      {/* List of all candidates */}
      <CandidateList />
    </div>
  );
}

export default App;
