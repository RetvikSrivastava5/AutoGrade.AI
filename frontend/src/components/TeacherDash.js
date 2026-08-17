import React from "react";
import "../components/teacher.css";
import { useNavigate, Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const TeacherDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  const earningsData = [
    { month: "Jan", earning: 12000 },
    { month: "Feb", earning: 15000 },
    { month: "Mar", earning: 10000 },
    { month: "Apr", earning: 18000 },
    { month: "May", earning: 22000 },
    { month: "Jun", earning: 20000 },
    { month: "Jul", earning: 24000 },
    { month: "Aug", earning: 26000 },
    { month: "Sep", earning: 21000 },
    { month: "Oct", earning: 23000 },
    { month: "Nov", earning: 25000 },
    { month: "Dec", earning: 30000 },
  ];

  return (
    <div className="dashboard">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>AutoGrade.AI</h2>
        <ul>
          <li><Link to="/teacherdash">Dashboard</Link></li>
          <li><Link to="/createexam">Create Exam</Link></li>
          <li><Link to="/questionpaper">Question Paper</Link></li>
          <li><Link to="/modalanswer">Model Answer</Link></li>
          <li><Link to="/reviewstudent">AI Evaluation & Review Students</Link></li>
          <li><Link to="/classperformance">Class Performance</Link></li>
          <li><Link to="/teacherprofile">Profile</Link></li>
        </ul>
      </aside>
      {/* MAIN */}
      <main className="main">
        <header className="topbar">
          <h1>Teacher Dashboard</h1>
          <button className="logout" onClick={handleLogout}>
            Logout
          </button>
        </header>
        {/* OVERVIEW CARDS */}
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Exams Created</h3>
            <p>12</p>
          </div>
          <div className="stat-card">
            <h3>Submissions</h3>
            <p>340</p>
          </div>

          <div className="stat-card">
            <h3>AI Evaluated</h3>
            <p>310</p>
          </div>

          <div className="stat-card">
            <h3>Pending Review</h3>
            <p>30</p>
          </div>
        </div>
        {/* BAR CHART: Teacher Earnings */}
        <div className="chart-section">
          <h2>Monthly Earnings (₹)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={earningsData} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#222" />
              <XAxis dataKey="month" stroke="#00ff99" />
              <YAxis stroke="#00ff99" />
              <Tooltip contentStyle={{ backgroundColor: "#111", border: "none", color: "#00ff99" }} />
              <Bar dataKey="earning" fill="#00ff99" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </main>
    </div>
  );
};

export default TeacherDashboard;
