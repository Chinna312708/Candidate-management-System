import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CandidateList.css";

const API = "http://localhost:5000/api/candidates";

export default function CandidateList() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function fetchCandidates() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API);
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setCandidates(data);
    } catch (err) {
      setError(err.message || "Fetch error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCandidates();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Delete this candidate?")) return;
    try {
      const res = await fetch(`${API}/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message || `Delete failed (${res.status})`);
      }
      fetchCandidates();
    } catch (err) {
      alert(`Delete error: ${err.message}`);
    }
  }

  function handleEdit(id) {
    navigate(`/edit/${id}`);
  }

  return (
    <div className="candidate-list">
      <div className="list-header">
        <h2>Candidates</h2>
        <div>
          <button onClick={fetchCandidates} className="refresh-btn">Refresh</button>
        </div>
      </div>

      {loading && <p className="info">Loading...</p>}
      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && candidates.length === 0 && (
        <p className="info">No candidates yet. Use the Add form to create one.</p>
      )}

      {!loading && candidates.length > 0 && (
        <table className="candidate-table">
          <thead>
            <tr>
              <th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Status</th><th>Resume</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map(c => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone_number || "-"}</td>
                <td>{c.current_status || "-"}</td>
                <td>{c.resume_link ? <a href={c.resume_link} target="_blank" rel="noreferrer">View</a> : "-"}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(c.id)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(c.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
