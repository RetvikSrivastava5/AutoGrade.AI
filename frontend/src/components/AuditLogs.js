import React, { useState } from "react";
import "../components/fp.css";

const AuditLogs = () => {
  const [logs] = useState([
    {
      id: 1,
      action: "Exam Created",
      performedBy: "Admin",
      description: "Math Midterm - Class 10",
      timestamp: "2026-01-30 10:45 AM",
    },
    {
      id: 2,
      action: "Result Published",
      performedBy: "Admin",
      description: "Science Final - Class 9",
      timestamp: "2026-01-30 12:10 PM",
    },
  ]);

  const [disputes, setDisputes] = useState([
    {
      id: 1,
      studentName: "Rahul Sharma",
      rollNo: "23",
      exam: "Math Midterm",
      reason: "Marks mismatch",
      status: "Pending",
    },
  ]);

  const resolveDispute = (id) => {
    setDisputes(
      disputes.map((d) =>
        d.id === id ? { ...d, status: "Resolved" } : d
      )
    );
  };

  return (
    <div className="exam-page">

      {/* ===== AUDIT LOGS ===== */}
      <div className="card">
        <h2>Audit Logs</h2>

        <table>
          <thead>
            <tr>
              <th>Action</th>
              <th>Performed By</th>
              <th>Description</th>
              <th>Date & Time</th>
            </tr>
          </thead>

          <tbody>
            {logs.map((log) => (
              <tr key={log.id}>
                <td>{log.action}</td>
                <td>{log.performedBy}</td>
                <td>{log.description}</td>
                <td>{log.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ===== DISPUTE RESOLUTION ===== */}
      <div className="card">
        <h2>Dispute / Re-evaluation Requests</h2>

        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Roll No</th>
              <th>Exam</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {disputes.length === 0 && (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  No disputes found
                </td>
              </tr>
            )}

            {disputes.map((d) => (
              <tr key={d.id}>
                <td>{d.studentName}</td>
                <td>{d.rollNo}</td>
                <td>{d.exam}</td>
                <td>{d.reason}</td>
                <td>
                  <span
                    className={`badge ${
                      d.status === "Resolved" ? "green" : "red"
                    }`}
                  >
                    {d.status}
                  </span>
                </td>
                <td>
                  {d.status === "Pending" && (
                    <button onClick={() => resolveDispute(d.id)}>
                      Resolve
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default AuditLogs;
