import React from 'react';
import { Link, useNavigate } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import '../components/Student.css';
export default function StudentDash() {
  const navigate = useNavigate();
  // Logout function
  const handleLogout = () => {
    navigate("/login");
  };

  // Sample attendance data
  const attendanceData = [
    { month: 'Mon', attendance: 90 },
    { month: 'Feb', attendance: 85 },
    { month: 'Mar', attendance: 92 },
    { month: 'Apr', attendance: 88 },
    { month: 'May', attendance: 95 },
    { month: 'Jun', attendance: 80 },
    { month: 'Jul', attendance: 87 },
    { month: 'Aug', attendance: 70 },
    { month: 'Sep', attendance: 95 },
    { month: 'Oct', attendance: 60 },
    { month: 'Nov', attendance: 85 },
    { month: 'Dec', attendance: 80 },
  ];

  return (
    <div className="student-dashboard">
      {/* SIDEBAR */}
      <aside className="student-sidebar">
        <h2 className="sidebar-title">AutoGrade.AI</h2>
        <ul className="sidebar-links">
          <li><Link to="/studentsdash">Dashboard</Link></li>
          <li><Link to="/studentresult">Result</Link></li>
          <li><Link to="/answersheet">Answer Sheet Review</Link></li>
          <li><Link to="/analytics">Performance Analytics</Link></li>
          <li><Link to="/chatbot">AI-Feedback System</Link></li>
          <li><Link to="/studentprofile">Profile</Link></li>
        </ul>
      </aside>
      {/* MAIN CONTENT */}
      <main className="student-main">
        <header className="topbar">
          <h1 className="main-title">Student Dashboard</h1>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </header>
 {/* OVERVIEW CARDS */}
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Subjects</h3>
            <p>12</p>
          </div>
          <div className="stat-card">
            <h3>Attendance</h3>
            <p>340</p>
          </div>
          <div className="stat-card">
            <h3>No of Books issued</h3>
            <p>30</p>
          </div>
          <div className="stat-card">
            <h3> No of Lectures </h3>
            <p>50</p>
          </div>
        </div>
        {/* Attendance Chart */}
        <div className="attendance-chart-container">
          <h2 className="chart-title">Monthly Attendance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart
              data={attendanceData}
              margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="month" stroke="#00ff99" />
              <YAxis stroke="#00ff99" />
              <Tooltip contentStyle={{ backgroundColor: 'black', border: 'none', color: '#00ff99' }} />
              <Legend />
              <Line type="monotone" dataKey="attendance" stroke="#00ff99" strokeWidth={3} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </main>
    </div>
  );
}
