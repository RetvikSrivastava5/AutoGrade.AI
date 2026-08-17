import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import logo from "../components/logo.png";
import "../components/login.css";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password
        }
      );

      const data = response.data;

      // check backend response
      if (!data.success) {
        alert(data.message || "Login failed");
        setLoading(false);
        return;
      }

      // role validation
      if (data.user.role !== role) {
        alert("Please select the correct role");
        setLoading(false);
        return;
      }

      // store token and user
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("studentId", data.user._id); // ✅ Added studentId

      // redirect based on role
      if (data.user.role === "admin") {
        navigate("/admindash");
      } else if (data.user.role === "teacher") {
        navigate("/teacherdash");
      } else {
        navigate("/studentsdash");
      }

    } catch (error) {
      console.error("Login Error:", error);
      alert(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-box">

        {/* LEFT SECTION */}
        <div className="login-left">
          <img src={logo} alt="AutoGrade.AI Logo" className="login-logo" />
          <h1>Welcome to AutoGrade.AI</h1>
          <p>
            Smart AI-powered platform for automated exam evaluation,
            result analytics, and academic performance tracking.
          </p>
        </div>

        {/* RIGHT SECTION */}
        <div className="login-right">
          <h2>Login</h2>

          <form className="login-form" onSubmit={handleSubmit}>

            {/* ROLE SELECTION */}
            <div className="role-selection">

              <label>
                <input
                  type="radio"
                  value="admin"
                  checked={role === "admin"}
                  onChange={(e) => setRole(e.target.value)}
                />
                Admin
              </label>

              <label>
                <input
                  type="radio"
                  value="teacher"
                  checked={role === "teacher"}
                  onChange={(e) => setRole(e.target.value)}
                />
                Teacher
              </label>

              <label>
                <input
                  type="radio"
                  value="student"
                  checked={role === "student"}
                  onChange={(e) => setRole(e.target.value)}
                />
                Student
              </label>

            </div>

            {/* EMAIL */}
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {/* PASSWORD */}
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {/* FORGOT PASSWORD */}
            <div className="forgot-password">
              <Link to="/forgotpassword">Forgot Password?</Link>
            </div>

            {/* LOGIN BUTTON */}
            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Login;