import React, { useState } from "react";
import "./App.css";

function App() {
  const [assignments, setAssignments] = useState([]);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("All");

  const addAssignment = () => {
    if (!title || !subject || !dueDate) {
      alert("Please fill all fields");
      return;
    }

    const today = new Date();
    const due = new Date(dueDate);

    let status = "Pending";

    if (due < today) {
      status = "Late";
    }

    const newAssignment = {
      id: Date.now(),
      title,
      subject,
      dueDate,
      status,
    };

    setAssignments([...assignments, newAssignment]);

    setTitle("");
    setSubject("");
    setDueDate("");
  };

  const updateStatus = (id, status) => {
    setAssignments(
      assignments.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const filteredAssignments =
    filter === "All"
      ? assignments
      : assignments.filter((a) => a.subject === filter);

  const total = assignments.length;
  const submitted = assignments.filter(
    (a) => a.status === "Submitted"
  ).length;
  const pending = assignments.filter(
    (a) => a.status === "Pending"
  ).length;
  const late = assignments.filter((a) => a.status === "Late").length;

  const subjects = [...new Set(assignments.map((a) => a.subject))];

  return (
    <div className="container">
      <h1>📚 Assignment Submission Tracker</h1>

      <div className="dashboard">
        <div className="card total">
          <h3>Total</h3>
          <p>{total}</p>
        </div>

        <div className="card submitted">
          <h3>Submitted</h3>
          <p>{submitted}</p>
        </div>

        <div className="card pending">
          <h3>Pending</h3>
          <p>{pending}</p>
        </div>

        <div className="card late">
          <h3>Late</h3>
          <p>{late}</p>
        </div>
      </div>

      <div className="form">
        <input
          type="text"
          placeholder="Assignment Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button onClick={addAssignment}>Add Assignment</button>
      </div>

      <div className="filter">
        <label>Filter Subject: </label>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          {subjects.map((sub, index) => (
            <option key={index}>{sub}</option>
          ))}
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Subject</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Update</th>
          </tr>
        </thead>

        <tbody>
          {filteredAssignments.map((item) => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td>{item.subject}</td>
              <td>{item.dueDate}</td>

              <td>
                <span className={`status ${item.status.toLowerCase()}`}>
                  {item.status}
                </span>
              </td>

              <td>
                <select
                  value={item.status}
                  onChange={(e) =>
                    updateStatus(item.id, e.target.value)
                  }
                >
                  <option>Submitted</option>
                  <option>Pending</option>
                  <option>Late</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;