const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

/* =========================
   DATABASE CONNECTION
========================= */
connectDB();

/* =========================
   MIDDLEWARE
========================= */

app.use(
  cors({
    origin: "*",
    credentials: true
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* =========================
   ROUTE IMPORTS
========================= */

const authRoutes = require("./routes/auth.routes");
const teacherRoutes = require("./routes/teacher.routes");
const studentRoutes = require("./routes/student.routes");
const examRoutes = require("./routes/exam.routes");
const resultRoutes = require("./routes/result.routes");
const chatRoutes = require("./routes/chat.routes");

/* ✅ Extra Result Route File */
const resultRoute = require("./routes/resultRoutes");

/* =========================
   ROUTES
========================= */

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is running..."
  });
});

/* =========================
   API ROUTES
========================= */

app.use("/api/auth", authRoutes);
app.use("/api/teacher", teacherRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/exams", examRoutes);

/* ✅ Result Routes (Both Files) */
app.use("/api/results", resultRoutes);
app.use("/api/results", resultRoute);

app.use("/api/chat", chatRoutes);

/* =========================
   404 HANDLER
========================= */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

/* =========================
   GLOBAL ERROR HANDLER
========================= */

app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

/* =========================
   SERVER START
========================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});