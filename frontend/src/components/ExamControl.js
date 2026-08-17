import React, { useState } from "react";
import "../components/fp.css";
const ExamControl = () => {
  const [exams, setExams] = useState([]);

  const [form, setForm] = useState({
    title: "",
    className: "",
    subject: "",
    date: "",
    duration: "",
    totalMarks: "",
    passMarks: "",
    status: "Draft",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setExams([...exams, { ...form, id: Date.now() }]);

    setForm({
      title: "",
      className: "",
      subject: "",
      date: "",
      duration: "",
      totalMarks: "",
      passMarks: "",
      status: "Draft",
    });
  };

  const deleteExam = (id) => {
    setExams(exams.filter((e) => e.id !== id));
  };

  const toggleStatus = (id) => {
    setExams(
      exams.map((e) =>
        e.id === id
          ? { ...e, status: e.status === "Draft" ? "Published" : "Draft" }
          : e
      )
    );
  };

  return (
    <div className="exam-page">

      {/* CREATE EXAM */}
      <div className="card">
        <h2>Create Exam</h2>

        <form onSubmit={handleSubmit}>
          <input name="title" placeholder="Exam Title" value={form.title} onChange={handleChange} required />
          <input name="className" placeholder="Class" value={form.className} onChange={handleChange} required />
          <input name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} required />
          <input type="date" name="date" value={form.date} onChange={handleChange} />
          <input name="duration" placeholder="Duration (mins)" value={form.duration} onChange={handleChange} />
          <input name="totalMarks" placeholder="Total Marks" value={form.totalMarks} onChange={handleChange} />
          <input name="passMarks" placeholder="Passing Marks" value={form.passMarks} onChange={handleChange} />

          <select name="status" value={form.status} onChange={handleChange}>
            <option>Draft</option>
            <option>Published</option>
          </select>

          <button type="submit">Create Exam</button>
        </form>
      </div>

      {/* EXAM LIST */}
      <div className="card">
        <h2>Exam List</h2>

        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Class</th>
              <th>Subject</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {exams.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  No exams created
                </td>
              </tr>
            )}

            {exams.map((exam) => (
              <tr key={exam.id}>
                <td>{exam.title}</td>
                <td>{exam.className}</td>
                <td>{exam.subject}</td>
                <td>{exam.date}</td>
                <td>{exam.totalMarks}</td>
                <td>
                  <span className={`badge ${exam.status === "Published" ? "green" : ""}`}>
                    {exam.status}
                  </span>
                </td>
                <td>
                  <button onClick={() => toggleStatus(exam.id)}>Toggle</button>
                  <button onClick={() => deleteExam(exam.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default ExamControl;
