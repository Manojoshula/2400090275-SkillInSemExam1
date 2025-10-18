import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({ name: "", age: "", className: "" });
  const [submitted, setSubmitted] = useState(null);

  // handle input change
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  // handle submit
  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) return alert("Please enter the student's name.");
    if (!form.age || isNaN(form.age) || Number(form.age) <= 0)
      return alert("Please enter a valid age.");
    if (!form.className.trim()) return alert("Please enter the class name.");

    setSubmitted({ ...form });
  }

  // reset form
  function handleReset() {
    setForm({ name: "", age: "", className: "" });
    setSubmitted(null);
  }

  return (
    <div className="container">
      <h1>College Portal</h1>

      <div className="form-card">
        <h2>Student Form</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Name:
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter name"
            />
          </label>

          <label>
            Age:
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              placeholder="Enter age"
            />
          </label>

          <label>
            Class:
            <input
              type="text"
              name="className"
              value={form.className}
              onChange={handleChange}
              placeholder="Enter class"
            />
          </label>

          <div className="buttons">
            <button type="submit">Submit</button>
            <button type="button" onClick={handleReset} className="reset-btn">
              Reset
            </button>
          </div>
        </form>
      </div>

      {submitted && (
        <div className="result-card">
          <h3>Submitted Details</h3>
          <p><strong>Name:</strong> {submitted.name}</p>
          <p><strong>Age:</strong> {submitted.age}</p>
          <p><strong>Class:</strong> {submitted.className}</p>
        </div>
      )}
    </div>
  );
}
