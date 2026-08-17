import React, { useState } from "react";
import "../components/fp.css";

const AdminProfile = () => {
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@gmail.com",
    role: "Administrator",
    phone: "9876543210",
    password: "",
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    alert("Profile updated successfully!");
    setProfile({ ...profile, password: "" });
  };

  return (
    <div className="exam-page">
      {/* PROFILE INFO */}
      <div className="card">
        <h2>Profile</h2>
        <form onSubmit={handleUpdate}>
          <input
            name="name"
            placeholder="Admin Name"
            value={profile.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            placeholder="Email Address"
            value={profile.email}
            onChange={handleChange}
            required
          />
          <input
            name="phone"
            placeholder="Phone Number"
            value={profile.phone}
            onChange={handleChange}
          />
          <input
            name="role"
            value={profile.role}
            disabled
          />
          <input
            type="password"
            name="password"
            placeholder="New Password"
            value={profile.password}
            onChange={handleChange}
          />
          <button type="submit">Update Profile</button>
        </form>
      </div>
      {/* SECURITY INFO  */}
      <div className="card">
        <h2>Security</h2>
        <table>
          <thead>
            <tr>
              <th>Setting</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Password Last Changed</td>
              <td>17 March 2026</td>
            </tr>
            <tr>
              <td>Two-Factor Authentication</td>
              <td>
                <span className="badge green">Enabled</span>
              </td>
            </tr>
            <tr>
              <td>Last Login</td>
              <td>18 March 2026, 4:00 PM</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProfile;
