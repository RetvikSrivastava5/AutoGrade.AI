import React, { useState } from "react";
import axios from "axios";
import "../components/ai.css";

const dummyStudents = [
  { id: "69a6d1e7cf6600631347e286", name: "Rahul", roll: "CS101" },
  { id: "65f12ab1a4a2b1c1c1c1c102", name: "Student B", roll: "CS102" },
  { id: "65f12ab1a4a2b1c1c1c1c103", name: "Student C", roll: "CS103" }
];

export default function AIEvaluationPage() {

  const [selectedStudent, setSelectedStudent] = useState(dummyStudents[0]);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [evaluation, setEvaluation] = useState([]);
  const [totalScore, setTotalScore] = useState(0);
  const [maxScore, setMaxScore] = useState(0);
  const [finalized, setFinalized] = useState(false);
  const [loading, setLoading] = useState(false);

  const examId = "69b5a5d49f75c9993b66b056"; // your real exam id

  const handleUpload = async () => {

    if (uploadedFiles.length === 0) {
      alert("Please upload answer sheet images");
      return;
    }

    try {

      setLoading(true);

      const formData = new FormData();

      formData.append("studentId", selectedStudent.id);

      for (let file of uploadedFiles) {
        formData.append("answers", file); // MUST match backend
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

      setEvaluation(res.data.questionWiseMarks || []);
      setTotalScore(res.data.obtainedMarks || 0);
      setMaxScore(res.data.totalMarks || 0);

      alert("Evaluation completed!");

    } catch (error) {

      console.error("UPLOAD ERROR:", error.response?.data || error);

      alert(
        error.response?.data?.message ||
        "Evaluation failed. Check backend logs."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-page">

      <h1 className="text-2xl font-bold mb-4">
        AI Answer Sheet Evaluation
      </h1>

      <div className="bg-zinc-900 rounded-2xl p-4 mb-6">

        <h2 className="font-semibold mb-3">
          Upload Student Answer Sheet
        </h2>

        <div className="flex gap-4 items-center">

          <input
            type="file"
            multiple
            accept="image/*,application/pdf"
            onChange={(e) => setUploadedFiles([...e.target.files])}
          />

          <button
            onClick={handleUpload}
            disabled={loading}
            className="bg-green-500 text-black px-6 py-2 rounded-xl"
          >
            {loading ? "Evaluating..." : "Upload & Evaluate"}
          </button>

        </div>

      </div>

      <div className="grid grid-cols-4 gap-6">

        <div className="bg-zinc-900 rounded-2xl p-4">

          <h2 className="font-semibold mb-3">Students</h2>

          {dummyStudents.map((s) => (

            <div
              key={s.id}
              onClick={() => setSelectedStudent(s)}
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

        <div className="col-span-3 bg-zinc-900 rounded-2xl p-4">

          <h2 className="font-semibold mb-3">
            Question-wise AI Evaluation
          </h2>

          <table className="w-full text-left">

            <thead>
              <tr className="text-zinc-400">
                <th>Question</th>
                <th>Score</th>
              </tr>
            </thead>

            <tbody>

              {evaluation.length === 0 ? (
                <tr>
                  <td colSpan="2">No evaluation yet</td>
                </tr>
              ) : (
                evaluation.map((row, i) => (

                  <tr key={i} className="border-t border-zinc-800">
                    <td>{row.questionKey}</td>
                    <td>{row.score}</td>
                  </tr>

                ))
              )}

            </tbody>

          </table>

        </div>

      </div>

      <div className="bg-zinc-900 rounded-2xl p-4 mt-6 flex justify-between">

        <div>
          <p className="text-lg font-semibold">Final Score</p>
          <p className="text-green-400 text-xl">
            {totalScore} / {maxScore}
          </p>
        </div>

        <button
          onClick={() => setFinalized(true)}
          disabled={finalized}
          className={`px-6 py-2 rounded-xl ${
            finalized ? "bg-zinc-700" : "bg-green-500 text-black"
          }`}
        >
          {finalized ? "Finalized" : "Finalize Marks"}
        </button>

      </div>

    </div>
  );
}