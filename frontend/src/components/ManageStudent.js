import React, { useState } from "react";
import "../components/managet.css";

const ManageStudent = () => {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    roll: "",
    className: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addStudent = () => {
    if (!form.name || !form.roll) return;

    setStudents([...students, form]);
    setForm({ name: "", email: "", roll: "", className: "" });
  };

  const removeStudent = (index) => {
    const updated = students.filter((_, i) => i !== index);
    setStudents(updated);
  };

  return (
    <div className="ms-wrapper">
      <div className="ms-box">

        {/* LEFT FORM */}
        <div className="ms-left">
          <h1>Manage Students</h1>
          <p>Add, view & manage students</p>

          <input
            name="name"
            placeholder="Student Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="roll"
            placeholder="Roll Number"
            value={form.roll}
            onChange={handleChange}
          />

          <input
            name="className"
            placeholder="Semester"
            value={form.className}
            onChange={handleChange}
          />

          <button onClick={addStudent}>Add Student</button>
        </div>

        {/* RIGHT TABLE */}
        <div className="ms-right">
          <table className="ms-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Roll</th>
                <th>Class</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {students.map((s, index) => (
                <tr key={index}>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.roll}</td>
                  <td>{s.className}</td>
                  <td>
                    <button onClick={() => removeStudent(index)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}

              {students.length === 0 && (
                <tr>
                  <td colSpan="5">No students added</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default ManageStudent;
