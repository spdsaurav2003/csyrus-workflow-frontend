import React, { useState, useEffect } from 'react';

const RequestFormModal = ({ isOpen, onClose, onSubmit, request }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('MEDIUM');
  const [reviewerId, setReviewerId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (request) {
      setTitle(request.title || '');
      setDescription(request.description || '');
      setPriority(request.priority || 'MEDIUM');
      setReviewerId(request.reviewer_id || '');
    } else {
      setTitle('');
      setDescription('');
      setPriority('MEDIUM');
      setReviewerId('');
    }
    setError('');
  }, [request, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    if (!reviewerId.trim()) {
      setError('Reviewer ID is required');
      return;
    }

    // Basic UUID validation regex
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(reviewerId.trim())) {
      setError('Reviewer ID must be a valid UUID format');
      return;
    }

    onSubmit({
      title,
      description,
      priority,
      reviewer_id: reviewerId.trim()
    });
  };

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
        <h2 style={{ margin: 0, color: '#1e293b' }}>
          {request ? 'Edit Approval Request' : 'New Approval Request'}
        </h2>
        
        {error && (
          <div style={{ color: '#ef4444', backgroundColor: '#fef2f2', padding: '0.5rem', borderRadius: '4px', fontSize: '0.85rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#475569' }}>Title</label>
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              placeholder="e.g. Purchase order approval"
              style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#475569' }}>Description</label>
            <textarea 
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              placeholder="Context and reason for this request..."
              rows={4}
              style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #cbd5e1', resize: 'vertical' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#475569' }}>Priority</label>
            <select 
              value={priority} 
              onChange={(e) => setPriority(e.target.value)}
              style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #cbd5e1', backgroundColor: '#fff' }}
            >
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#475569' }}>Reviewer ID (UUID)</label>
            <input 
              type="text" 
              value={reviewerId} 
              onChange={(e) => setReviewerId(e.target.value)} 
              placeholder="e.g. 550e8400-e29b-41d4-a716-446655440000"
              style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #cbd5e1' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
            <button type="button" onClick={onClose} style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#e2e8f0',
              color: '#475569',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>Cancel</button>
            <button type="submit" style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#3b82f6',
              color: '#ffffff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RequestFormModal;
