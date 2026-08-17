import React, { useEffect, useState } from "react";
import axios from "axios";
import "./studentResult.css";

const StudentAnswerReview = () => {

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const studentId = localStorage.getItem("studentId");

  useEffect(() => {

    const fetchReviews = async () => {

      try {

        if (!token || !studentId) {
          console.log("Missing token or studentId");
          setLoading(false);
          return;
        }

        const res = await axios.get(
          `http://localhost:5000/api/results/student/${studentId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        console.log("Review Response:", res.data);

        if (res.data.success) {
          setReviews(res.data.results || []);
        }

      } catch (err) {
        console.error("Review fetch error:", err);
      }

      setLoading(false);
    };

    fetchReviews();

  }, [studentId, token]);

  return (
    <div className="result-page">

      <h2>📄 My Answer Sheet Review</h2>

      <div className="result-card">

        {loading ? (
          <p>Loading review...</p>
        ) : reviews.length === 0 ? (
          <p>No Review Data Found</p>
        ) : (

          reviews.map((review, index) => (

            <div key={review._id} className="ai-feedback">

              <h3>Exam {index + 1}</h3>

              <p>
                <b>Exam Name :</b> {review.exam?.title}
              </p>

              <p>
                <b>Obtained Marks :</b> {review.obtainedMarks}
              </p>

              <p>
                <b>Total Marks :</b> {review.totalMarks}
              </p>

              <p>
                <b>Percentage :</b>{" "}
                {(
                  (review.obtainedMarks / review.totalMarks) *
                  100
                ).toFixed(2)}%
              </p>

            </div>

          ))

        )}

      </div>
    </div>
  );
};

export default StudentAnswerReview;