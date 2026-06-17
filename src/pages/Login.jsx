import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (user) {
      if (user.role === 'Reviewer') {
        navigate('/reviewer', { replace: true });
      } else {
        navigate('/requester', { replace: true });
      }
    }
  }, [user, navigate]);

  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:8000/api/v1/auth/google/login';
  };

  const expired = searchParams.get('expired');
  const error = searchParams.get('error');

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#f1f5f9',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        padding: '2.5rem',
        borderRadius: '8px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        width: '90%',
        maxWidth: '400px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem'
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.75rem', color: '#1e293b' }}>Sign In</h1>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem', color: '#64748b' }}>
            Workflow Approval Management System
          </p>
        </div>

        {expired && (
          <div style={{ color: '#b45309', backgroundColor: '#fef3c7', padding: '0.6rem', borderRadius: '4px', fontSize: '0.85rem' }}>
            Session expired. Please sign in again.
          </div>
        )}

        {error && (
          <div style={{ color: '#ef4444', backgroundColor: '#fef2f2', padding: '0.6rem', borderRadius: '4px', fontSize: '0.85rem' }}>
            Authentication failed: {error}
          </div>
        )}

        <button 
          onClick={handleGoogleLogin} 
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.75rem',
            padding: '0.75rem 1rem',
            borderRadius: '6px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#ffffff',
            color: '#334155',
            fontWeight: 'bold',
            fontSize: '1rem',
            cursor: 'pointer',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
            transition: 'background-color 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#ffffff'}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" style={{ display: 'block' }}>
            <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69a5.74 5.74 0 0 1-2.49 3.77v3.13h4.03c2.37-2.18 3.73-5.39 3.73-8.75z"/>
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-4.03-3.13c-1.12.75-2.55 1.19-3.9 1.19-3.02 0-5.58-2.04-6.49-4.78H1.31v3.23A11.99 11.99 0 0 0 12 24z"/>
            <path fill="#FBBC05" d="M5.51 14.37A7.16 7.16 0 0 1 5.12 12c0-.82.14-1.63.39-2.37V6.4H1.31A11.99 11.99 0 0 0 0 12c0 2.18.59 4.23 1.31 6.13l4.2-3.76z"/>
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.43-3.43A11.93 11.93 0 0 0 12 0 11.99 11.99 0 0 0 1.31 6.4l4.2 3.23a7.16 7.16 0 0 1 6.49-4.88z"/>
          </svg>
          Sign in with Google
        </button>
      </div>
    </div>
  );
};

export default Login;
