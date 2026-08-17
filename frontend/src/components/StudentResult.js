import React, { useEffect, useState, useRef, useCallback } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from "chart.js";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "./studentResult.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const ResultPage = () => {

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  const resultRef = useRef();

  // ✅ Replace with dynamic student id from login user in production
  const studentId = "69a6d1e7cf6600631347e286";

  // ⭐ Get token from localStorage
  const token = localStorage.getItem("token");

  /* ===============================
     FETCH RESULTS (PRODUCTION SAFE)
  =============================== */

  const fetchResults = useCallback(async () => {

    try {

      if (!token || !studentId) return;

      const res = await axios.get(
        `http://localhost:5000/api/results/student/${studentId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (res.data.success) {
        setResults(res.data.results);
      }

    } catch (error) {
      console.error("Result fetch error:", error);
    } finally {
      setLoading(false);
    }

  }, [studentId, token]);

  useEffect(() => {
    fetchResults();
  }, [fetchResults]);

  /* ===============================
     DOWNLOAD PDF
  =============================== */

  const downloadPDF = async () => {

    const element = resultRef.current;

    if (!element) return;

    const canvas = await html2canvas(element);

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF();

    const imgWidth = 190;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
    pdf.save("result.pdf");
  };

  /* ===============================
     CHART DATA
  =============================== */

  const chartData = {
    labels: results.map(r => r.exam?.title),
    datasets: [
      {
        label: "Obtained Marks",
        data: results.map(r => r.obtainedMarks),
        backgroundColor: "#22c55e"
      },
      {
        label: "Total Marks",
        data: results.map(r => r.totalMarks),
        backgroundColor: "#f8fafc"
      }
    ]
  };

  /* ===============================
     UI
  =============================== */

  return (
    <div className="result-page">

      <h2>Student Result</h2>

      <button className="download-btn" onClick={downloadPDF}>
        Download PDF
      </button>

      <div ref={resultRef} className="result-card">

        {loading ? (
          <p>Loading results...</p>
        ) : results.length === 0 ? (
          <p>No Results Found</p>
        ) : (
          <>
            <table>
              <thead>
                <tr>
                  <th>Exam</th>
                  <th>Obtained Marks</th>
                  <th>Total Marks</th>
                  <th>Percentage</th>
                </tr>
              </thead>

              <tbody>
                {results.map(result => (
                  <tr key={result._id}>
                    <td>{result.exam?.title}</td>
                    <td>{result.obtainedMarks}</td>
                    <td>{result.totalMarks}</td>
                    <td>
                      {(
                        (result.obtainedMarks / result.totalMarks) *
                        100
                      ).toFixed(2)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="chart-box">
              <h3>Performance Chart</h3>
              <Bar data={chartData} />
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default ResultPage;