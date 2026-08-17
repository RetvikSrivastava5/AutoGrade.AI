import React, { useState } from "react";
import "../components/Student.css";
import defaultStudentImage from "../components/teacher.jpg"; // Replace with default student image

export default function StudentProfilePage() {
  const [student] = useState({
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "+91 9876543210",
    sem: "4",
    section: "C",
    department: "CS Department",
    rollno: "60"
  });

  const [studentImage, setStudentImage] = useState(defaultStudentImage);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setStudentImage(URL.createObjectURL(file));
    }
  };

  const handleProfileUpdate = () => {
    alert("Student profile updated!");
  };

  return (
    <div className="student-profile-page">
      <h1 className="student-profile-title glow-text">
        Student Profile
      </h1>

      <div className="student-profile-card">
        {/* Student Image */}
        <div className="student-image-section">
          <img
            src={studentImage}
            alt="Student"
            className="student-image"
          />
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="student-image-upload"
          />
        </div>

        {/* Student Info */}
        <div className="student-info-section">
          <h2 className="student-name">{student.name}</h2>
          <p><strong>Email:</strong> {student.email}</p>
          <p><strong>Phone:</strong> {student.phone}</p>
          <p><strong>Semester:</strong> {student.sem}</p>
          <p><strong>Section:</strong> {student.section}</p>
          <p><strong>Department:</strong> {student.department}</p>
          <p><strong>Roll No:</strong> {student.rollno}</p>

          <button
            className="update-profile-btn"
            onClick={handleProfileUpdate}
          >
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
}
