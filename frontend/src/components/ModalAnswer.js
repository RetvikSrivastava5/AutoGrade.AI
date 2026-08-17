import React, { useState } from "react";
import axios from "axios";
import "../components/teacher.css";

const ModelAnswer = () => {

  const [files, setFiles] = useState([]);
  const [exam, setExam] = useState("");

  const handleFileChange = (e) => {
    setFiles([...e.target.files]);
  };

  const handleUpload = async () => {

    if (!exam || files.length === 0) {
      alert("Please select exam and files");
      return;
    }

    try {

      const formData = new FormData();

      // append files (IMPORTANT: name must be "files")
      files.forEach((file) => {
        formData.append("files", file);
      });

      const token = localStorage.getItem("token");

      const res = await axios.post(
        `http://localhost:5000/api/teacher/exam/${exam}/model-answers`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
          }
        }
      );

      console.log(res.data);

      alert("Model answers uploaded successfully");

      setFiles([]);
      setExam("");

    } catch (error) {

      console.error(error);

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Upload failed");
      }

    }

  };

  return (
    <div className="upload-page">

      <h2>Upload Model Answers</h2>

      <div className="upload-form">

        <select
          value={exam}
          onChange={(e) => setExam(e.target.value)}
        >
          <option value="">Select Subject</option>

          <option value="69aabec4dcc685208c63edb7">Math-4</option>
          <option value="69b9600ead49e202d7a23557">Soft Skills</option>
          <option value="65f3ab4c2b9e3a1f9c123458">COA</option>
          <option value="69abce219c1b2444b5d2a079">Data Structures</option>
          <option value="69b5a5d49f75c9993b66b056">UHV</option>

        </select>

        <input
          type="file"
          multiple
          accept="image/*,application/pdf"
          onChange={handleFileChange}
        />

        <button onClick={handleUpload}>
          Upload
        </button>

      </div>

      <div className="uploaded-files">

        <h3>Selected Files</h3>

        {files.length === 0 ? (
          <p>No files selected</p>
        ) : (
          <ul>
            {files.map((file, index) => (
              <li key={index}>
                {file.name} ({(file.size / 1024).toFixed(2)} KB)
              </li>
            ))}
          </ul>
        )}

      </div>

    </div>
  );

};

export default ModelAnswer;