import React from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <nav className="navbar" style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem',
      backgroundColor: '#1e293b',
      color: '#f8fafc',
      borderBottom: '1px solid #334155',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div className="navbar-brand">
        <strong style={{ fontSize: '1.25rem' }}>Approval Workflow Portal</strong>
      </div>
      <div className="navbar-user" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span><strong>{user.name}</strong></span>
        <span className={`badge badge-${user.role.toLowerCase()}`} style={{
          padding: '0.25rem 0.5rem',
          borderRadius: '4px',
          fontSize: '0.85rem',
          fontWeight: 'bold',
          backgroundColor: user.role === 'Reviewer' ? '#0284c7' : '#475569',
          color: '#ffffff'
        }}>{user.role}</span>
        <button onClick={logout} className="btn-logout" style={{
          padding: '0.4rem 0.8rem',
          borderRadius: '4px',
          border: 'none',
          backgroundColor: '#ef4444',
          color: '#ffffff',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
