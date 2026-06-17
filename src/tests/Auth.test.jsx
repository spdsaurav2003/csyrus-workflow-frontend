import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import Login from '../pages/Login';
import ProtectedRoute from '../routes/ProtectedRoute';
import RoleRoute from '../routes/RoleRoute';
import { AuthContext } from '../context/AuthContext';

const renderWithAuthAndRouter = (component, authValue, initialEntry = '/') => {
  return render(
    <AuthContext.Provider value={authValue}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route path="/login" element={<div>Login Page</div>} />
          <Route path="/dashboard" element={<div>Requester Dashboard</div>} />
          <Route path="/reviewer" element={<div>Reviewer Dashboard</div>} />
          <Route path="/" element={component} />
          
          <Route element={<ProtectedRoute />}>
            <Route path="/protected" element={<div>Protected Element</div>} />
            <Route element={<RoleRoute requiredRole="Reviewer" />}>
              <Route path="/protected-reviewer" element={<div>Reviewer Only Element</div>} />
            </Route>
          </Route>
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  );
};

describe('Auth Flow & Routing Tests', () => {
  it('Login page renders Google Sign-in button', () => {
    const mockAuthValue = { user: null, loading: false };
    render(
      <AuthContext.Provider value={mockAuthValue}>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </AuthContext.Provider>
    );
    expect(screen.getByText(/Sign in with Google/i)).toBeInTheDocument();
  });

  it('ProtectedRoute redirects to login if unauthenticated', () => {
    const mockAuthValue = { user: null, loading: false };
    renderWithAuthAndRouter(null, mockAuthValue, '/protected');
    expect(screen.getByText(/Login Page/i)).toBeInTheDocument();
  });

  it('ProtectedRoute renders content if authenticated', () => {
    const mockAuthValue = { user: { name: 'Alice', role: 'Requester' }, loading: false };
    renderWithAuthAndRouter(null, mockAuthValue, '/protected');
    expect(screen.getByText(/Protected Element/i)).toBeInTheDocument();
  });

  it('RoleRoute redirects a Requester away from a Reviewer guarded route', () => {
    const mockAuthValue = { user: { name: 'Alice', role: 'Requester' }, loading: false };
    renderWithAuthAndRouter(null, mockAuthValue, '/protected-reviewer');
    expect(screen.getByText(/Requester Dashboard/i)).toBeInTheDocument();
  });

  it('RoleRoute allows a Reviewer to access a Reviewer guarded route', () => {
    const mockAuthValue = { user: { name: 'Bob', role: 'Reviewer' }, loading: false };
    renderWithAuthAndRouter(null, mockAuthValue, '/protected-reviewer');
    expect(screen.getByText(/Reviewer Only Element/i)).toBeInTheDocument();
  });
});
