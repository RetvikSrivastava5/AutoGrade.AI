import React, { useState } from "react";
import axios from "axios";
import "./chatbot.css";

const AIChatbotPage = () => {
  const [studentId, setStudentId] = useState("");
  const [examId, setExamId] = useState("");
  const [messages, setMessages] = useState([]);

  const getFeedback = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/chat/feedback", {
        studentId,
        examId,
      });

      setMessages([
        ...messages,
        { type: "bot", text: res.data.feedback }
      ]);
    } catch (error) {
      setMessages([
        ...messages,
        { type: "bot", text: "Failed to fetch feedback." }
      ]);
    }
  };

  return (
    <div className="chat-wrapper">
      <div className="chat-box">
        <h2>AI Exam Feedback Chatbot</h2>

        <div className="chat-inputs">
          <input
            type="text"
            placeholder="Enter Student ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Exam ID"
            value={examId}
            onChange={(e) => setExamId(e.target.value)}
          />

          <button onClick={getFeedback}>Get AI Feedback</button>
        </div>

        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div key={index} className="bot-msg">
              {msg.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AIChatbotPage;