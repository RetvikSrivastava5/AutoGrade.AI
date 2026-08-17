import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import "../components/fp.css";

const API = "http://localhost:5000/api/results";
const USER_API = "http://localhost:5000/api/auth/users";
const EXAM_API = "http://localhost:5000/api/exams";

const ResultControl = () => {

  const [results, setResults] = useState([]);
  const [students, setStudents] = useState([]);
  const [exams, setExams] = useState([]);

  const [form, setForm] = useState({
    student: "",
    exam: "",
    totalMarks: "",
    obtainedMarks: ""
  });

  const token = localStorage.getItem("token");

  /* ======================
     FETCH RESULTS
  ====================== */

  const fetchResults = useCallback(async () => {
    try {

      const res = await axios.get(API, {
        headers: { Authorization: `Bearer ${token}` }
      });

      console.log("Results:", res.data);

      setResults(res.data.results || res.data || []);

    } catch (error) {
      console.error(error);
    }
  }, [token]);

  /* ======================
     FETCH STUDENTS
  ====================== */

  const fetchStudents = useCallback(async () => {
    try {

      const res = await axios.get(USER_API, {
        headers: { Authorization: `Bearer ${token}` }
      });

      console.log("Students API:", res.data);

      const users = res.data.users || res.data || [];

      // Only students
      const onlyStudents = users.filter(u => u.role === "student");

      setStudents(onlyStudents);

    } catch (error) {
      console.log(error);
    }
  }, [token]);

  /* ======================
     FETCH EXAMS
  ====================== */

  const fetchExams = useCallback(async () => {
    try {

      const res = await axios.get(EXAM_API, {
        headers: { Authorization: `Bearer ${token}` }
      });

      console.log("Exams API:", res.data);

      setExams(res.data.exams || res.data || []);

    } catch (error) {
      console.log(error);
    }
  }, [token]);

  useEffect(() => {
    fetchResults();
    fetchStudents();
    fetchExams();
  }, [fetchResults, fetchStudents, fetchExams]);

  /* ======================
     HANDLE CHANGE
  ====================== */

  const handleChange = (e) => {

    const { name, value } = e.target;

    if (name === "exam") {

      const selectedExam = exams.find(ex => ex._id === value);

      setForm({
        ...form,
        exam: value,
        totalMarks: selectedExam?.totalMarks || ""
      });

    } else {

      setForm({
        ...form,
        [name]: value
      });

    }
  };

  /* ======================
     ADD RESULT
  ====================== */

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        API,
        {
          student: form.student,
          exam: form.exam,
          totalMarks: Number(form.totalMarks),
          obtainedMarks: Number(form.obtainedMarks)
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert("✅ Result Added Successfully");

      setForm({
        student: "",
        exam: "",
        totalMarks: "",
        obtainedMarks: ""
      });

      fetchResults();

    } catch (error) {

      console.log(error);
      alert("❌ Failed to add result");

    }
  };

  /* ======================
     DELETE RESULT
  ====================== */

  const deleteResult = async (id) => {

    try {

      await axios.delete(`${API}/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      fetchResults();

    } catch (error) {
      console.log(error);
    }
  };

  /* ====================== UI ====================== */

  return (

    <div className="exam-page">

      {/* ADD RESULT */}
      <div className="card">

        <h2>Add Result</h2>

        <form onSubmit={handleSubmit}>

          {/* STUDENT DROPDOWN */}
          <select
            name="student"
            value={form.student}
            onChange={handleChange}
            required
          >
            <option value="">Select Student</option>

            {students.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name || s.username || s.email}
              </option>
            ))}

          </select>

          {/* EXAM DROPDOWN */}
          <select
            name="exam"
            value={form.exam}
            onChange={handleChange}
            required
          >
            <option value="">Select Exam</option>

            {exams.map((e) => (
              <option key={e._id} value={e._id}>
                {e.title} ({e.totalMarks} Marks)
              </option>
            ))}

          </select>

          {/* TOTAL MARKS AUTO */}
          <input
            type="number"
            value={form.totalMarks}
            placeholder="Total Marks"
            readOnly
          />

          {/* OBTAINED MARKS */}
          <input
            name="obtainedMarks"
            type="number"
            placeholder="Obtained Marks"
            value={form.obtainedMarks}
            onChange={handleChange}
            required
          />

          <button type="submit">Add Result</button>

        </form>

      </div>


      {/* RESULT LIST */}

      <div className="card">

        <h2>Result List</h2>

        <table>

          <thead>

            <tr>
              <th>Student</th>
              <th>Exam</th>
              <th>Total</th>
              <th>Obtained</th>
              <th>%</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {results.map((r) => {

              const percent = r.totalMarks
                ? ((r.obtainedMarks / r.totalMarks) * 100).toFixed(1)
                : 0;

              return (

                <tr key={r._id}>
                  <td>
                    {r.student?.name ||
                     r.student?.username ||
                     r.student?.email ||
                     "N/A"}
                  </td>

                  <td>{r.exam?.title || "N/A"}</td>

                  <td>{r.totalMarks}</td>
                  <td>{r.obtainedMarks}</td>

                  <td>{percent}%</td>

                  <td>
                    <button onClick={() => deleteResult(r._id)}>
                      Delete
                    </button>
                  </td>
                </tr>

              );
            })}

          </tbody>

        </table>

      </div>

    </div>

  );
};

export default ResultControl;