import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./CandidateForm.css";

const API = "http://localhost:5000/api/candidates";

export default function CandidateForm() {
  const navigate = useNavigate();
  const { id } = useParams(); // get id from /edit/:id

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone_number: "",
    current_status: "",
    resume_link: ""
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      // Fetch candidate to prefill form
      fetch(`${API}/${id}`)
        .then(res => {
          if (!res.ok) throw new Error("Candidate not found");
          return res.json();
        })
        .then(data => setForm(data))
        .catch(err => alert(err.message));
    }
  }, [id]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const method = id ? "PUT" : "POST";
      const url = id ? `${API}/${id}` : API;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message || `Error: ${res.status}`);
      }

      alert(id ? "Candidate updated successfully!" : "Candidate created successfully!");
      navigate("/"); // go back to list
    } catch (err) {
      alert(`Submit error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="candidate-form" onSubmit={handleSubmit}>
      <h2>{id ? "Edit Candidate" : "Add Candidate"}</h2>
      <label>Name:<input name="name" value={form.name} onChange={handleChange} required /></label>
      <label>Email:<input type="email" name="email" value={form.email} onChange={handleChange} required /></label>
      <label>Phone:<input name="phone_number" value={form.phone_number} onChange={handleChange} /></label>
      <label>Status:<input name="current_status" value={form.current_status} onChange={handleChange} /></label>
      <label>Resume Link:<input name="resume_link" value={form.resume_link} onChange={handleChange} /></label>
      <button type="submit" disabled={loading}>{loading ? "Saving..." : id ? "Update Candidate" : "Add Candidate"}</button>
    </form>
  );
}
