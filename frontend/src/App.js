import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import LandingPage from "./components/LandingPage";
import DashLand from "./components/AdminDash";
import ForgotPassword from "./components/Forgotpassword";
import ForgotPasswordForm from "./components/FPform";
import PieChart from "./components/PieChart"; 
import ManageTeacher from "./components/ManageTeacher";
import AreaChart from "./components/Areachart"; 
import ManageStudent from "./components/ManageStudent";
import ExamControl from "./components/ExamControl";
import ResultControl from "./components/ResultControl";
import AuditLogs from "./components/AuditLogs";
import AdminProfile from "./components/AdminProfile";
import TeacherDash from "./components/TeacherDash";
import CreateExam from "./components/CreateExam";
import QuestionPaper from "./components/QuestionPaper";
import ModalAnswer from "./components/ModalAnswer";
import AiEvaulation from "./components/AiEvaulation";
import ReviewStudent from "./components/ReviewStudent";
import ClassPerformance from "./components/ClassPerformance";
import TeacherProfile from "./components/TeacherProfile";
import StudentDash from "./components/StudentDash";
import StudentProfile from "./components/StudentProfile";
import Chatbot from "./components/Chatbot"; 
import StudentResult from "./components/StudentResult";
import AnswerReviewPage from "./components/AnswerReviewPage";
import StudentAnalytics from "./components/StudentAnalytics";
const App = () => {
  const myRouter = createBrowserRouter([
    { path: "/", element: <LandingPage /> },
    { path: "/login", element: <Login /> },
    { path: "/dashboard", element: <Dashboard /> },
    { path: "/admindash", element: <DashLand /> },
    { path: "/forgotpassword", element: <ForgotPassword /> },
    { path: "/forgotpasswordform", element: <ForgotPasswordForm /> },
    { path: "/piechart", element: <PieChart /> }, 
    { path: "/manageteacher", element: <ManageTeacher /> },
    { path: "/areachart", element: <AreaChart /> },
    { path: "/managestudent", element: <ManageStudent /> },
    { path: "/examcontrol", element: <ExamControl /> },
    { path: "/resultcontrol", element: <ResultControl /> },
    { path: "/auditlogs", element: <AuditLogs /> },
    { path: "/adminprofile", element: <AdminProfile /> },
    { path: "/teacherdash", element: <TeacherDash /> },
    { path: "/createexam", element: <CreateExam /> },
    { path: "/questionpaper", element: <QuestionPaper /> },
    { path: "/modalanswer", element: <ModalAnswer /> },
    { path: "/aievaluate", element: <AiEvaulation /> },
    { path: "/reviewstudent", element: <ReviewStudent /> },
    { path: "/classperformance", element: <ClassPerformance /> },
    { path: "/teacherprofile", element: <TeacherProfile /> },
    { path: "/studentsdash", element: <StudentDash /> },
    { path: "/studentprofile", element: <StudentProfile /> },
    { path: "/chatbot", element: <Chatbot /> },
    { path: "/studentresult", element: <StudentResult /> },
    { path: "/answersheet", element: <AnswerReviewPage /> },
    { path: "/analytics", element: <StudentAnalytics /> },
  ]);

  return <RouterProvider router={myRouter} />;
};

export default App;