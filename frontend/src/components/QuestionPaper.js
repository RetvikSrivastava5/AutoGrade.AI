import React, { useState } from "react";
import axios from "axios";
import "../components/teacher.css";

const QuestionPaper = () => {

  const [files, setFiles] = useState([]);
  const [exam, setExam] = useState("");
  const [title, setTitle] = useState("");

  const handleFileChange = (e) => {
    setFiles([...e.target.files]);
  };

  const handleUpload = async () => {

    if (!title || !exam || files.length === 0) {
      alert("Please fill all details and select files");
      return;
    }

    try {

      const formData = new FormData();

      // add title
      formData.append("title", title);

      // append files
      files.forEach((file) => {
        formData.append("files", file);
      });

      const token = localStorage.getItem("token");

      const res = await axios.post(
        `http://localhost:5000/api/teacher/exam/${exam}/question-paper`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
          }
        }
      );

      console.log(res.data);

      alert("Question papers uploaded successfully");

      setFiles([]);
      setTitle("");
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

      <h2>Upload Question Paper</h2>

      <div className="upload-form">

        <input
          type="text"
          placeholder="Paper Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select value={exam} onChange={(e) => setExam(e.target.value)}>

          <option value="">Select Subject</option>

          <option value="69aabec4dcc685208c63edb7">Math-4</option>
          <option value="69b9600ead49e202d7a23557">UHV</option>
          <option value="65f3ab4c2b9e3a1f9c123458">COA</option>
          <option value="69abce219c1b2444b5d2a079">Data Structures</option>
          <option value="69b5a5d49f75c9993b66b056">Soft Skills</option>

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

export default QuestionPaper;