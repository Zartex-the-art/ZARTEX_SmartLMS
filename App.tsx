
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import StudentDashboard from './pages/student/StudentDashboard';
import { Role } from './types';
import AnalyticsPage from './pages/admin/AnalyticsPage';
import UploadPage from './pages/admin/UploadPage';

const ProtectedRoute: React.FC<{ children: React.ReactNode; role: Role }> = ({ children, role }) => {
  const auth = useAuth();
  if (!auth.user || auth.user.role !== role) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  const auth = useAuth();

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={!auth.user ? <LoginPage /> : <Navigate to={auth.user.role === Role.ADMIN ? "/admin" : "/student"} />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute role={Role.ADMIN}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
       <Route
        path="/admin/upload"
        element={
          <ProtectedRoute role={Role.ADMIN}>
            <UploadPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/analytics"
        element={
          <ProtectedRoute role={Role.ADMIN}>
            <AnalyticsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student"
        element={
          <ProtectedRoute role={Role.STUDENT}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </AuthProvider>
  );
};

export default App;
