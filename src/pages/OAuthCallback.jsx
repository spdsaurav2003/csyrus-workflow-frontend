import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import apiClient from '../api/client';

const OAuthCallback = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [error, setError] = useState('');

  useEffect(() => {
    const token = searchParams.get('token');
    const callbackError = searchParams.get('error');

    if (callbackError) {
      setError(callbackError);
      return;
    }

    if (token) {
      login(token)
        .then(async () => {
          try {
            // Fetch profile explicitly to determine role and execute immediate redirection
            const response = await apiClient.get('/auth/me', {
              headers: { Authorization: `Bearer ${token}` }
            });
            const user = response.data;
            if (user.role === 'Reviewer') {
              navigate('/reviewer', { replace: true });
            } else {
              navigate('/requester', { replace: true });
            }
          } catch (fetchErr) {
            console.error(fetchErr);
            setError('Failed to fetch user role information.');
          }
        })
        .catch((err) => {
          console.error(err);
          setError('Failed to configure secure authentication session.');
        });
    } else {
      setError('Token not provided in callback parameters.');
    }
  }, [searchParams, login, navigate]);

  if (error) {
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
          padding: '2.5rem', 
          backgroundColor: '#ffffff', 
          borderRadius: '8px', 
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          maxWidth: '400px', 
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <h2 style={{ margin: 0, color: '#ef4444' }}>Sign In Error</h2>
          <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem' }}>{error}</p>
          <button 
            onClick={() => navigate('/login', { replace: true })} 
            style={{ 
              padding: '0.5rem 1rem', 
              backgroundColor: '#ef4444', 
              color: '#ffffff', 
              border: 'none', 
              borderRadius: '4px', 
              cursor: 'pointer',
              fontWeight: 'bold',
              marginTop: '0.5rem'
            }}
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh', 
      backgroundColor: '#f8fafc', 
      color: '#475569', 
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ margin: '0 0 0.5rem 0' }}>Signing In...</h2>
        <p style={{ margin: 0 }}>Please wait while we establish your secure session.</p>
      </div>
    </div>
  );
};

export default OAuthCallback;
