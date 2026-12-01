import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const ResumePrep = lazy(() => import("./pages/ResumePrep"));
const Landing = lazy(() => import("./pages/Landing"));
const History = lazy(() => import("./pages/History"));
const InterviewPage = lazy(() => import("./pages/InterviewPage"));
const RolePrep = lazy(() => import("./pages/RolePrep"));

const PageLoader = () => (
  <div className="min-h-screen bg-black flex items-center justify-center text-white">
    <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute><Dashboard /></ProtectedRoute>
            }
          />
          <Route
            path="/resume-prep"
            element={
              <ProtectedRoute><ResumePrep /></ProtectedRoute>
            }
          />
          <Route
            path="/role-prep"
            element={
              <ProtectedRoute><RolePrep /></ProtectedRoute>
            }
          />
          <Route
            path="/history"
            element={
              <ProtectedRoute><History /></ProtectedRoute>
            }
          />
          <Route
            path="/interview"
            element={
              <ProtectedRoute><InterviewPage /></ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;