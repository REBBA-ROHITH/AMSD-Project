import { BrowserRouter, Routes, Route } from "react-router-dom";

// AUTH
import CommonLogin from "./pages/CommonLogin";
import Register from "./pages/Register";

// STUDENT
import StudentDashboard from "./pages/StudentDashboard";
import Jobs from "./pages/Jobs";
import MyApplications from "./pages/MyApplications";
import Profile from "./pages/Profile";

// ADMIN
import AdminDashboard from "./pages/AdminDashboard";
import AdminPostJob from "./pages/AdminPostJob";
import AdminApplications from "./pages/AdminApplications";
import AdminReceivedApplications from "./pages/AdminReceivedApplications";
import AdminReviewedApplications from "./pages/AdminReviewedApplications";

// PROTECTED ROUTES
import ProtectedRoute from "./components/ProtectedRoute";
import AdminProtectedRoute from "./components/AdminProtectedRoute";

import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* COMMON LOGIN */}
        <Route path="/" element={<CommonLogin />} />

        {/* REGISTER */}
        <Route path="/register" element={<Register />} />

        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* STUDENT ROUTES */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/jobs"
          element={
            <ProtectedRoute>
              <Jobs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/applications"
          element={
            <ProtectedRoute>
              <MyApplications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* ADMIN ROUTES */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/post-job"
          element={
            <AdminProtectedRoute>
              <AdminPostJob />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/applications"
          element={
            <AdminProtectedRoute>
              <AdminApplications />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/received-applications"
          element={
            <AdminProtectedRoute>
              <AdminReceivedApplications />
            </AdminProtectedRoute>
          }
        />

        <Route
          path="/admin/reviewed-applications"
          element={
            <AdminProtectedRoute>
              <AdminReviewedApplications />
            </AdminProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
