import React from "react";
import "../components/style.css";
import PieChart from "./PieChart";
import { useNavigate, Link } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>AutoGrade.AI</h2>
        <ul>
          <li>
            <Link to="/admindash">Dashboard</Link>
          </li>
          <li>
            <Link to="/managestudent">Students</Link>
          </li>
          <li>
            <Link to="/manageteacher">Faculty</Link>
          </li>
          <li>
            <Link to="/examcontrol">Exam Control</Link> 
            </li>
            <li>
            <Link to="/resultcontrol">Result Control</Link> 
            </li>
            <li>
              <Link to="/auditlogs">Audit-Logs</Link>
            </li>
            <li>
              <Link to="/adminprofile">Admin Profile</Link>
            </li>
        </ul>
      </aside>
      <main className="main">
        <header className="topbar">
          <h1>Admin Dashboard</h1>
          <button className="logout" onClick={handleLogout}>
            Logout
          </button>
        </header>
        {/* Cards Section */}
        <section className="cards">
          <div className="card">
            Total Students <br />
            <span>1250</span>
          </div>
          <div className="card">
            Faculty <br />
            <span>85</span>
          </div>
          <div className="card">
            Courses <br />
            <span>42</span>
          </div>
          <div className="card">
            Departments <br />
            <span>8</span>
          </div>
        </section>
        {/* Pie Chart Section */}
        <section className="chart-section">
          <h2>Tracking Records </h2>
          <div className="chart-container">
            <PieChart />
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
