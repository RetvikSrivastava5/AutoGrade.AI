import React, { useState } from "react";
import axios from "axios";
import "../components/ai.css";

const students = [
  { id: "69a6d1e7cf6600631347e286", name: "Rahul", roll: "CS101" },
  { id: "65f12ab1a4a2b1c1c1c1c102", name: "Student B", roll: "CS102" },
  { id: "65f12ab1a4a2b1c1c1c1c103", name: "Student C", roll: "CS103" }
];

export default function StudentReviewPage() {

  const [selectedStudent, setSelectedStudent] = useState(students[0]);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [totalScore, setTotalScore] = useState(0);
  const [maxScore, setMaxScore] = useState(0);
  const [performance, setPerformance] = useState("");
  const [reviewed, setReviewed] = useState(false);
  const [loading, setLoading] = useState(false);

  const examId = "69b5a5d49f75c9993b66b056";

  const handleStudentChange = (student) => {
    setSelectedStudent(student);
    setUploadedFiles([]);
    setTotalScore(0);
    setMaxScore(0);
    setPerformance("");
    setReviewed(false);
  };

  const handleUpload = async () => {

    if (uploadedFiles.length === 0) {
      alert("Upload answer sheet first");
      return;
    }

    try {

      setLoading(true);

      const formData = new FormData();

      formData.append("studentId", selectedStudent.id);

      for (let file of uploadedFiles) {
        formData.append("answers", file);
      }

      const res = await axios.post(
        `http://localhost:5000/api/teacher/exam/${examId}/answer-sheet`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      console.log(res.data);

      setTotalScore(res.data.obtainedMarks || 0);
      setMaxScore(res.data.totalMarks || 0);

      alert("AI Evaluation Completed");

    } catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Evaluation failed. Check backend."
      );

    } finally {
      setLoading(false);
    }
  };

  const handleMarkReviewed = () => {
    setReviewed(true);
    alert(`Review saved for ${selectedStudent.name}`);
  };

  return (
    <div className="ai-page">

      <h1 className="text-2xl font-bold mb-4">
        Student Review
      </h1>

      <p className="text-zinc-400 mb-6">
        Currently Reviewing: {selectedStudent.name} ({selectedStudent.roll})
      </p>

      <div className="grid grid-cols-4 gap-6">

        {/* STUDENT LIST */}

        <div className="bg-zinc-900 rounded-2xl p-4">

          <h2 className="font-semibold mb-3">Students</h2>

          {students.map((s) => (

            <div
              key={s.id}
              onClick={() => handleStudentChange(s)}
              className={`p-2 rounded-lg cursor-pointer mb-2 ${
                selectedStudent.id === s.id
                  ? "bg-green-500 text-black"
                  : "bg-zinc-800"
              }`}
            >
              {s.name} ({s.roll})
            </div>

          ))}

        </div>

        {/* REVIEW PANEL */}

        <div className="col-span-3 bg-zinc-900 rounded-2xl p-4">

          <h2 className="font-semibold mb-3">
            Upload Answer Sheet
          </h2>

          <input
            type="file"
            multiple
            accept="image/*,application/pdf"
            onChange={(e) => setUploadedFiles([...e.target.files])}
            className="mb-4"
          />

          <button
            onClick={handleUpload}
            disabled={loading}
            className="bg-green-500 text-black px-6 py-2 rounded-xl mb-6"
          >
            {loading ? "Evaluating..." : "Upload & Evaluate"}
          </button>

          {/* ANSWER SHEET PREVIEW */}

          <h2 className="font-semibold mb-3">
            Uploaded Answer Sheet
          </h2>

          <div className="bg-zinc-800 rounded-xl p-4 mb-6">

            {uploadedFiles.length === 0 ? (
              <p className="text-zinc-400">
                No answer sheet uploaded
              </p>
            ) : (

              uploadedFiles.map((file, index) => (

                <div key={index} className="mb-4">

                  {file.type.includes("image") ? (

                    <img
                      src={URL.createObjectURL(file)}
                      alt="Answer Sheet"
                      className="max-h-96 rounded-lg"
                    />

                  ) : file.type === "application/pdf" ? (

                    <iframe
                      src={URL.createObjectURL(file)}
                      title="PDF Preview"
                      className="w-full h-96"
                    />

                  ) : (
                    <p>Preview not available</p>
                  )}

                </div>

              ))

            )}

          </div>

          {/* PERFORMANCE */}

          <div className="flex items-center gap-4 mb-6">

            <label className="font-semibold">
              Performance:
            </label>

            <select
              value={performance}
              onChange={(e) => setPerformance(e.target.value)}
              className="bg-zinc-800 text-green-400 p-2 rounded-lg"
            >
              <option value="">Select</option>
              <option value="Excellent">Excellent</option>
              <option value="Good">Good</option>
              <option value="Average">Average</option>
              <option value="Poor">Poor</option>
            </select>

            {performance && (
              <span className="text-green-400 font-semibold">
                {performance}
              </span>
            )}

          </div>

          {/* FINAL SCORE */}

          <div className="flex justify-between items-center">

            <div>

              <p className="text-lg font-semibold">
                Final Score
              </p>

              <p className="text-green-400 text-xl">
                {totalScore} / {maxScore}
              </p>

            </div>

            <button
              onClick={handleMarkReviewed}
              disabled={reviewed}
              className={`px-6 py-2 rounded-xl ${
                reviewed
                  ? "bg-zinc-700"
                  : "bg-green-500 text-black"
              }`}
            >
              {reviewed ? "Reviewed" : "Mark as Reviewed"}
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}