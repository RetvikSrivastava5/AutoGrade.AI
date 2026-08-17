import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import "../components/teacher.css";

const CreateExam = () => {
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

  const token = localStorage.getItem("token");

  /* =========================
     FETCH EXAMS
  ========================= */
  const fetchExams = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/exams", {
        headers: { Authorization: `Bearer ${token}` },
      });

      console.log("API Response:", res.data);

      // Ensure exams is always an array
      if (Array.isArray(res.data)) {
        setExams(res.data);
      } else if (Array.isArray(res.data.data)) {
        setExams(res.data.data);
      } else if (Array.isArray(res.data.exams)) {
        setExams(res.data.exams);
      } else {
        setExams([]);
      }

    } catch (err) {
      console.error("Error fetching exams:", err);
    }
  }, [token]);

  useEffect(() => {
    fetchExams();
  }, [fetchExams]);

  /* =========================
     HANDLE FORM CHANGE
  ========================= */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* =========================
     CREATE EXAM
  ========================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/exams", form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchExams();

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

    } catch (err) {
      alert("Error creating exam");
    }
  };

  /* =========================
     DELETE EXAM
  ========================= */
  const deleteExam = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/exams/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchExams();
    } catch (err) {
      alert("Error deleting exam");
    }
  };

  /* =========================
     TOGGLE STATUS
  ========================= */
  const toggleStatus = async (exam) => {
    try {
      await axios.put(
        `http://localhost:5000/api/exams/${exam._id}`,
        {
          status: exam.status === "Draft" ? "Published" : "Draft",
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      fetchExams();
    } catch (err) {
      alert("Error updating status");
    }
  };

  return (
    <div className="exam-page">

      {/* ================= CREATE EXAM FORM ================= */}
      <div className="card">
        <h2>Create Exam</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="title"
            placeholder="Exam Title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <input
            name="className"
            placeholder="Class"
            value={form.className}
            onChange={handleChange}
            required
          />

          <input
            name="subject"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />

          <input
            name="duration"
            placeholder="Duration (mins)"
            value={form.duration}
            onChange={handleChange}
          />

          <input
            name="totalMarks"
            placeholder="Total Marks"
            value={form.totalMarks}
            onChange={handleChange}
          />

          <input
            name="passMarks"
            placeholder="Passing Marks"
            value={form.passMarks}
            onChange={handleChange}
          />

          <select name="status" value={form.status} onChange={handleChange}>
            <option>Draft</option>
            <option>Published</option>
          </select>

          <button type="submit">Create Exam</button>
        </form>
      </div>

      {/* ================= EXAM LIST ================= */}
      <div className="card" style={{ marginTop: "2rem" }}>
        <h2>Exam List</h2>

        {exams.length === 0 ? (
          <p>No exams created yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Class</th>
                <th>Subject</th>
                <th>Date</th>
                <th>Duration</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {exams.map((exam) => (
                <tr key={exam._id}>
                  <td>{exam.title}</td>
                  <td>{exam.className}</td>
                  <td>{exam.subject}</td>
                  <td>{exam.date?.substring(0, 10)}</td>
                  <td>{exam.duration}</td>
                  <td>{exam.totalMarks}</td>
                  <td>{exam.status}</td>

                  <td>
                    <button onClick={() => toggleStatus(exam)}>
                      Toggle
                    </button>

                    <button onClick={() => deleteExam(exam._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        )}
      </div>

    </div>
  );
};

export default CreateExam;