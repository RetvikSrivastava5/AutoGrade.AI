import React, { useState } from "react";
import "../components/ai.css";

const dummyStudents = [
  { id: 1, name: "Student A", roll: "CS101", performance: "Good", score: 15, maxScore: 20 },
  { id: 2, name: "Student B", roll: "CS102", performance: "Excellent", score: 18, maxScore: 20 },
  { id: 3, name: "Student C", roll: "CS103", performance: "Average", score: 12, maxScore: 20 },
  { id: 4, name: "Student D", roll: "CS104", performance: "Poor", score: 8, maxScore: 20 },
];

export default function ClassPerformancePage() {
  const [sortBy, setSortBy] = useState("name"); // Sorting state

  // Sorting function
  const sortedStudents = [...dummyStudents].sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "score") return b.score - a.score;
    if (sortBy === "performance") {
      const order = { Excellent: 3, Good: 2, Average: 1, Poor: 0 };
      return order[b.performance] - order[a.performance];
    }
    return 0;
  });

  return (
    <div className="ai-page p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">Class Performance Overview</h1>

      {/* Sorting Options */}
      <div className="flex items-center gap-4 mb-6">
        <label className="font-semibold">Sort By:</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="bg-zinc-800 text-green-400 p-2 rounded-lg"
        >
          <option value="name">Name</option>
          <option value="score">Score</option>
          <option value="performance">Performance</option>
        </select>
      </div>

      {/* Students Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left bg-zinc-900 rounded-2xl p-4">
          <thead>
            <tr className="text-green-400">
              <th className="p-3">Name</th>
              <th className="p-3">Roll Number</th>
              <th className="p-3">Score</th>
              <th className="p-3">Max Score</th>
              <th className="p-3">Performance</th>
            </tr>
          </thead>
          <tbody>
            {sortedStudents.map((student) => (
              <tr key={student.id} className="border-t border-zinc-800">
                <td className="p-3">{student.name}</td>
                <td className="p-3">{student.roll}</td>
                <td className="p-3">{student.score}</td>
                <td className="p-3">{student.maxScore}</td>
                <td className={`p-3 font-semibold ${
                  student.performance === "Excellent" ? "text-green-400" :
                  student.performance === "Good" ? "text-green-300" :
                  student.performance === "Average" ? "text-yellow-400" :
                  "text-red-500"
                }`}>
                  {student.performance}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="mt-6 bg-zinc-900 rounded-2xl p-4">
        <h2 className="font-semibold mb-3">Class Summary</h2>
        <p>Total Students: {dummyStudents.length}</p>
        <p>
          Average Score:{" "}
          {(
            dummyStudents.reduce((sum, s) => sum + s.score, 0) / dummyStudents.length
          ).toFixed(2)}{" "}
          / {dummyStudents[0].maxScore}
        </p>
        <p>
          Performance Distribution:{" "}
          {`Excellent: ${dummyStudents.filter(s => s.performance==="Excellent").length}, `}
          {`Good: ${dummyStudents.filter(s => s.performance==="Good").length}, `}
          {`Average: ${dummyStudents.filter(s => s.performance==="Average").length}, `}
          {`Poor: ${dummyStudents.filter(s => s.performance==="Poor").length}`}
        </p>
      </div>
    </div>
  );
}
