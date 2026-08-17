import React, { useEffect, useState } from "react";
import axios from "axios";
import "../components/ai.css";

import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

export default function StudentAnalyticsPage() {

  const [results, setResults] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [pieData, setPieData] = useState([]);
  const [rank, setRank] = useState("-");
  const [loading, setLoading] = useState(true);

  const COLORS = ["#22c55e", "#f59e0b", "#ef4444", "#3b82f6"];

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/student/results",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      console.log("Results:", res.data);

      const data = res.data.results || [];

      setResults(data);

      /* LINE GRAPH DATA */

      const trend = data.map((r, i) => ({
        exam: r.examName || `Exam ${i + 1}`,
        marks: r.obtainedMarks
      }));

      setChartData(trend);

      /* PIE CHART DATA */

      const distribution = data.map((r, i) => ({
        name: r.examName || `Exam ${i + 1}`,
        value: r.obtainedMarks
      }));

      setPieData(distribution);

      /* CLASS RANK (DEMO CALCULATION) */

      const sorted = [...data].sort(
        (a, b) => b.obtainedMarks - a.obtainedMarks
      );

      const studentRank =
        sorted.findIndex(r => r.studentId === res.data.studentId) + 1;

      setRank(studentRank || "-");

    } catch (error) {

      console.error("Analytics Error:", error);

      alert("Failed to load analytics");

    } finally {

      setLoading(false);

    }
  };

  /* AI SKILL ANALYSIS */

  const strengths = results.filter(
    r => (r.obtainedMarks / r.totalMarks) * 100 >= 70
  );

  const weaknesses = results.filter(
    r => (r.obtainedMarks / r.totalMarks) * 100 < 40
  );

  if (loading) {
    return <div className="ai-page">Loading analytics...</div>;
  }

  return (
    <div className="ai-page">

      <h1 className="text-2xl font-bold mb-6">
        Student Performance Analytics
      </h1>

      {/* PERFORMANCE TREND */}

      <div className="bg-zinc-900 p-6 rounded-2xl mb-8">

        <h2 className="font-semibold mb-4">
          Performance Trend
        </h2>

        <ResponsiveContainer width="100%" height={300}>

          <LineChart data={chartData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="exam" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="marks"
              stroke="#22c55e"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

      {/* PIE CHART */}

      <div className="bg-zinc-900 p-6 rounded-2xl mb-8">

        <h2 className="font-semibold mb-4">
          Marks Distribution
        </h2>

        <ResponsiveContainer width="100%" height={300}>

          <PieChart>

            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              label
            >
              {pieData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />

          </PieChart>

        </ResponsiveContainer>

      </div>

      {/* AI SKILL ANALYSIS */}

      <div className="bg-zinc-900 p-6 rounded-2xl mb-8">

        <h2 className="font-semibold mb-4">
          AI Skill Analysis
        </h2>

        <div className="grid grid-cols-2 gap-6">

          <div>

            <h3 className="text-green-400 mb-2">
              Strengths
            </h3>

            {strengths.length === 0 ? (
              <p>No strong subjects</p>
            ) : (
              strengths.map((s, i) => (
                <p key={i}>
                  {s.examName} – {s.obtainedMarks}/{s.totalMarks}
                </p>
              ))
            )}

          </div>

          <div>

            <h3 className="text-red-400 mb-2">
              Weaknesses
            </h3>

            {weaknesses.length === 0 ? (
              <p>No weak subjects</p>
            ) : (
              weaknesses.map((w, i) => (
                <p key={i}>
                  {w.examName} – {w.obtainedMarks}/{w.totalMarks}
                </p>
              ))
            )}

          </div>

        </div>

      </div>

      {/* CLASS RANK */}

      <div className="bg-zinc-900 p-6 rounded-2xl">

        <h2 className="font-semibold mb-2">
          Class Rank
        </h2>

        <p className="text-3xl text-green-400">
          #{rank}
        </p>

      </div>

    </div>
  );
}