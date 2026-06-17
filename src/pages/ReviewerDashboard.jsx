import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import RequestCard from '../components/RequestCard';
import ReviewActionModal from '../components/ReviewActionModal';
import { getPendingRequests, approveRequest, rejectRequest } from '../api/reviewerApi';
import { useAuth } from '../context/AuthContext';

const ReviewerDashboard = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);

  const loadRequests = async () => {
    try {
      setLoading(true);
      const data = await getPendingRequests();
      setRequests(data);
    } catch (err) {
      console.error(err);
      setError('Failed to load pending requests.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleOpenReviewModal = (request) => {
    setSelectedRequest(request);
    setIsModalOpen(true);
  };

  const handleApprove = async (id, comments) => {
    try {
      await approveRequest(id, comments);
      setIsModalOpen(false);
      loadRequests();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || 'Failed to approve request.');
    }
  };

  const handleReject = async (id, comments) => {
    try {
      await rejectRequest(id, comments);
      setIsModalOpen(false);
      loadRequests();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || 'Failed to reject request.');
    }
  };

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>
      <Navbar />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.75rem', color: '#1e293b' }}>Reviewer Dashboard</h1>
          <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.9rem', color: '#64748b' }}>Approve or reject requests assigned to you</p>
        </div>

        {/* Profile Info Card */}
        <div style={{
          backgroundColor: '#fff',
          padding: '1.25rem',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
          fontSize: '0.9rem',
          color: '#475569',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.25rem'
        }}>
          <div><strong>Your Reviewer Email:</strong> {user.email}</div>
          <div><strong>Provide this Reviewer ID to Requesters:</strong> <code style={{ backgroundColor: '#f1f5f9', padding: '0.1rem 0.3rem', borderRadius: '3px' }}>{user.id}</code></div>
        </div>

        {/* Requests List */}
        <div>
          <h2 style={{ fontSize: '1.25rem', color: '#1e293b', marginBottom: '1rem' }}>Pending Requests ({requests.length})</h2>
          {error && <div style={{ color: '#ef4444', marginBottom: '1rem' }}>{error}</div>}

          {loading ? (
            <div>Loading requests...</div>
          ) : requests.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', color: '#64748b' }}>
              No pending requests assigned to you.
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '1rem'
            }}>
              {requests.map((req) => (
                <RequestCard 
                  key={req.id} 
                  request={req} 
                  onReview={handleOpenReviewModal}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <ReviewActionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onApprove={handleApprove}
        onReject={handleReject}
        request={selectedRequest}
      />
    </div>
  );
};

export default ReviewerDashboard;
