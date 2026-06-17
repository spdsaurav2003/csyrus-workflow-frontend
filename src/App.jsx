import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import ProtectedRoute from './routes/ProtectedRoute';
import RoleRoute from './routes/RoleRoute';

import Login from './pages/Login';
import OAuthCallback from './pages/OAuthCallback';
import RequesterDashboard from './pages/RequesterDashboard';
import ReviewerDashboard from './pages/ReviewerDashboard';

// Helper component to redirect root / route based on auth status and user role
const RootRedirect = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh', 
        backgroundColor: '#0f172a', 
        color: '#e2e8f0', 
        fontFamily: 'system-ui, sans-serif' 
      }}>
        <div>Loading session...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role === 'Reviewer') {
    return <Navigate to="/reviewer" replace />;
  }

  return <Navigate to="/requester" replace />;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/auth/callback" element={<OAuthCallback />} />

          {/* Requester Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<RoleRoute requiredRole="Requester" />}>
              <Route path="/requester" element={<RequesterDashboard />} />
            </Route>
          </Route>

          {/* Reviewer Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<RoleRoute requiredRole="Reviewer" />}>
              <Route path="/reviewer" element={<ReviewerDashboard />} />
            </Route>
          </Route>

          {/* Default / Fallback Route */}
          <Route path="/" element={<RootRedirect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
