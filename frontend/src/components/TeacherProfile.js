import React, { useState } from "react";
import "../components/ai.css";
import defaultTeacherImage from "../components/teacher.jpg";

export default function TeacherProfilePage() {
  const [teacher] = useState({
    name: "Dr.Shashank Dwivedi",
    email: "shashankd@gmail.com",
    subject: "Computer Organisation & Architecture",
    phone: "+91 9876543210",
    office: "Room 203, CS Department",
    bio: "Passionate about teaching computer architecture and AI-based systems. Loves mentoring students and researching advanced algorithms."
  });

  const [teacherImage, setTeacherImage] = useState(defaultTeacherImage);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setTeacherImage(URL.createObjectURL(file));
    }
  };

  const handleProfileUpdate = () => {
    alert("Teacher profile updated!");
  };

  return (
    <div className="ai-page p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">Teacher Profile</h1>

      <div className="teacher-profile-card bg-zinc-900 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6">
        {/* Teacher Image */}
        <div className="teacher-image-container flex-shrink-0">
          <img
            src={teacherImage}
            alt="Teacher"
            className="teacher-image rounded-2xl w-48 h-48 object-cover border-2 border-green-500"
          />

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="teacher-image-upload mt-2"
          />
        </div>

        {/* Teacher Info */}
        <div className="teacher-info flex-1 text-zinc-200">
          <h2 className="text-xl font-semibold mb-2">{teacher.name}</h2>
          <p className="mb-1"><strong>Email:</strong> {teacher.email}</p>
          <p className="mb-1"><strong>Subject:</strong> {teacher.subject}</p>
          <p className="mb-1"><strong>Phone:</strong> {teacher.phone}</p>
          <p className="mb-1"><strong>Office:</strong> {teacher.office}</p>
          <p className="mt-2"><strong>Bio:</strong> {teacher.bio}</p>

          <button
            className="update-profile-btn mt-4"
            onClick={handleProfileUpdate}
          >
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
}
