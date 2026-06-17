import React, { useState, useEffect } from 'react';

const ReviewActionModal = ({ isOpen, onClose, onApprove, onReject, request }) => {
  const [comments, setComments] = useState('');

  useEffect(() => {
    setComments('');
  }, [isOpen]);

  if (!isOpen || !request) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.6)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        padding: '2rem',
        borderRadius: '8px',
        width: '90%',
        maxWidth: '500px',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem'
      }}>
        <h2 style={{ margin: 0, color: '#1e293b' }}>Review Approval Request</h2>
        <div style={{ padding: '0.75rem', backgroundColor: '#f8fafc', borderRadius: '4px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontWeight: 'bold', fontSize: '0.95rem', color: '#1e293b' }}>{request.title}</div>
          <div style={{ fontSize: '0.85rem', color: '#475569', marginTop: '0.25rem' }}>{request.description}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <label style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#475569' }}>Comments / Reasons</label>
          <textarea 
            value={comments} 
            onChange={(e) => setComments(e.target.value)} 
            placeholder="Provide comments for your decision..."
            rows={4}
            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #cbd5e1', resize: 'vertical' }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
          <button onClick={onClose} style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#e2e8f0',
            color: '#475569',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}>Cancel</button>
          <button onClick={() => onReject(request.id, comments)} style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#ef4444',
            color: '#ffffff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}>Reject</button>
          <button onClick={() => onApprove(request.id, comments)} style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#10b981',
            color: '#ffffff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}>Approve</button>
        </div>
      </div>
    </div>
  );
};

export default ReviewActionModal;
