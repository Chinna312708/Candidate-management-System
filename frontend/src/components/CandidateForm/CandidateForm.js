// components/CandidateForm/CandidateForm.js
import React, { useState } from "react";
import "./CandidateForm.css";

const API = "http://localhost:5000/api/candidates";

export default function CandidateForm({ onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone_number: "",
    current_status: "",
    resume_link: ""
  });
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message || `Error: ${res.status}`);
      }
      alert("Candidate created successfully!");
      setForm({ name: "", email: "", phone_number: "", current_status: "", resume_link: "" });
      if (onSuccess) onSuccess(); // refresh list
    } catch (err) {
      alert(`Submit error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="candidate-form" onSubmit={handleSubmit}>
      <h2>Add Candidate</h2>
      <label>Name:<input name="name" value={form.name} onChange={handleChange} required /></label>
      <label>Email:<input type="email" name="email" value={form.email} onChange={handleChange} required /></label>
      <label>Phone:<input name="phone_number" value={form.phone_number} onChange={handleChange} /></label>
      <label>Status:<input name="current_status" value={form.current_status} onChange={handleChange} /></label>
      <label>Resume Link:<input name="resume_link" value={form.resume_link} onChange={handleChange} /></label>
      <button type="submit" disabled={loading}>{loading ? "Saving..." : "Add Candidate"}</button>
    </form>
  );
}
