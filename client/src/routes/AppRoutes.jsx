import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import DashboardPage from "../pages/dashboard/DashboardPage";

import LandingPage from "../pages/landing/LandingPage";

import LoginPage from "../pages/auth/LoginPage";

import SignupPage from "../pages/auth/SignupPage";

import GenerateAssessmentPage from "../pages/assessments/GenerateAssessmentPage";

import RecruiterDashboard from "../pages/recruiter/RecruiterDashboard";

import InterviewFeedbackPage from "../pages/ai/InterviewFeedbackPage";

import AssessmentsPage from "../pages/assessments/AssessmentsPage";

import AttemptAssessmentPage from "../pages/assessments/AttemptAssessmentPage";

import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
  return (
    <BrowserRouter>

      <Routes>

        <Route
  path="/"
  element={<LandingPage />}
/>

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/signup"
          element={<SignupPage />}
        />

        <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <DashboardPage />
    </ProtectedRoute>
  }
/>

        <Route
  path="/generate-assessment"
  element={
    <ProtectedRoute>
      <GenerateAssessmentPage />
    </ProtectedRoute>
  }
/>

<Route
  path="/recruiter"
  element={
    <ProtectedRoute>
      <RecruiterDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/interview-feedback"
  element={
    <ProtectedRoute>
      <InterviewFeedbackPage />
    </ProtectedRoute>
  }
/>

<Route
  path="/assessments"
  element={
    <ProtectedRoute>
      <AssessmentsPage />
    </ProtectedRoute>
  }
/>

<Route
  path="/assessment/:id"
  element={
    <ProtectedRoute>
      <AttemptAssessmentPage />
    </ProtectedRoute>
  }
/>

      </Routes>

    </BrowserRouter>
  );
};

export default AppRoutes;