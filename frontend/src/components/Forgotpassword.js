import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import navigate hook
import "../components/fp.css";
import fpImage from "../components/fp.jpeg";

const Forgotpassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate(); // Hook for programmatic navigation

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Reset link sent to:", email);
    alert(`Reset link sent to: ${email}`);

    // Clear input
    setEmail("");

    // Navigate to forgotpasswordform route
    navigate("/forgotpasswordform");
  };

  return (
    <div className="fp-wrapper">
      <div className="fp-box">

        {/* Left Side - Illustration */}
        <div className="fp-left">
          <img src={fpImage} alt="Forgot Password Illustration" />
          <h1>Forgot Your Password?</h1>
          <p>Enter your email address and we'll send you a link to reset your password.</p>
        </div>

        {/* Right Side - Form */}
        <div className="fp-right">
          <form className="fp-form" onSubmit={handleSubmit}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Send Reset Link</button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Forgotpassword;
