import React from 'react';

const RequestCard = ({ request, onEdit, onDelete, onReview }) => {
  const getPriorityColor = (prio) => {
    switch (prio) {
      case 'HIGH': return '#ef4444';
      case 'MEDIUM': return '#f59e0b';
      case 'LOW': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'APPROVED': return '#10b981';
      case 'REJECTED': return '#ef4444';
      case 'PENDING': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  return (
    <div className="request-card" style={{
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      padding: '1.25rem',
      backgroundColor: '#ffffff',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#1e293b' }}>{request.title}</h3>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <span style={{
            fontSize: '0.75rem',
            fontWeight: 'bold',
            padding: '0.2rem 0.5rem',
            borderRadius: '4px',
            color: '#fff',
            backgroundColor: getPriorityColor(request.priority)
          }}>{request.priority}</span>
          <span style={{
            fontSize: '0.75rem',
            fontWeight: 'bold',
            padding: '0.2rem 0.5rem',
            borderRadius: '4px',
            color: '#fff',
            backgroundColor: getStatusColor(request.status)
          }}>{request.status}</span>
        </div>
      </div>
      
      <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569', wordBreak: 'break-word' }}>
        {request.description || 'No description provided.'}
      </p>
      
      <div style={{ fontSize: '0.8rem', color: '#64748b', borderTop: '1px solid #f1f5f9', paddingTop: '0.5rem', marginTop: '0.5rem' }}>
        <div><strong>Reviewer:</strong> {request.reviewer ? request.reviewer.name : request.reviewer_id}</div>
        {request.creator && <div><strong>Created By:</strong> {request.creator.name}</div>}
        <div><strong>Last Updated:</strong> {new Date(request.updated_at).toLocaleString()}</div>
      </div>

      {request.status === 'PENDING' && (onEdit || onDelete || onReview) && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.5rem' }}>
          {onEdit && (
            <button onClick={() => onEdit(request)} style={{
              padding: '0.35rem 0.7rem',
              fontSize: '0.85rem',
              backgroundColor: '#3b82f6',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>Edit</button>
          )}
          {onDelete && (
            <button onClick={() => onDelete(request.id)} style={{
              padding: '0.35rem 0.7rem',
              fontSize: '0.85rem',
              backgroundColor: '#ef4444',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>Delete</button>
          )}
          {onReview && (
            <button onClick={() => onReview(request)} style={{
              padding: '0.35rem 0.7rem',
              fontSize: '0.85rem',
              backgroundColor: '#10b981',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>Process Review</button>
          )}
        </div>
      )}
    </div>
  );
};

export default RequestCard;
