import React, { useState } from "react";
import "../components/managet.css";
import Areachart from "./Areachart";

function ManageTeacher() {
  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    salary: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addTeacher = () => {
    if (!form.name || !form.email) return;

    setTeachers([
      ...teachers,
      {
        ...form,
        present: 0,
        absent: 0
      }
    ]);

    setForm({ name: "", email: "", phone: "", salary: "" });
  };

  const markPresent = (index) => {
    const updated = [...teachers];
    updated[index].present += 1;
    setTeachers(updated);
  };

  const markAbsent = (index) => {
    const updated = [...teachers];
    updated[index].absent += 1;
    setTeachers(updated);
  };

  return (
    <div className="mg-wrapper">
      <div className="mg-box">

        {/* LEFT */}
        <div className="mg-left">
          <h1>Manage Teacher</h1>
          <p>Add teachers, mark attendance & manage salary</p>

          <input
            name="name"
            placeholder="Teacher Name"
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
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
          />
          <input
            name="salary"
            placeholder="Monthly Salary"
            value={form.salary}
            onChange={handleChange}
          />

          <button onClick={addTeacher}>Add Teacher</button>
        </div>

        {/* RIGHT */}
        <div className="mg-right">
          <table className="mg-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {teachers.map((t, index) => (
                <tr key={index}>
                  <td>{t.name}</td>
                  <td>{t.email}</td>
                  <td>{t.present} days</td>
                  <td>{t.absent} days</td>
                  <td>₹ {t.salary}</td>
                  <td >
                    <button onClick={() => markPresent(index)}>
                      Present
                    </button>
                    <button
                      onClick={() => markAbsent(index)}
                      style={{ marginLeft: "6px" }}
                    >
                      Absent
                    </button>
                  </td>
                </tr>
              ))}

              {teachers.length === 0 && (
                <tr>
                  <td colSpan="7">No teachers added</td>
                </tr>
              )}
            </tbody>
          </table>

          {/* ATTENDANCE CHART */}
          {teachers.length > 0 && (
            <div className="attendance-chart">
              <h3>Attendance Overview (Present Days)</h3>
              <Areachart teachers={teachers} />
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default ManageTeacher;
