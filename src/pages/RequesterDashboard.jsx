import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import RequestCard from '../components/RequestCard';
import RequestFormModal from '../components/RequestFormModal';
import { getUserRequests, createRequest, updateRequest, deleteRequest } from '../api/requestsApi';
import { useAuth } from '../context/AuthContext';

const RequesterDashboard = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);

  const loadRequests = async () => {
    try {
      setLoading(true);
      const data = await getUserRequests();
      setRequests(data);
    } catch (err) {
      console.error(err);
      setError('Failed to load approval requests.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleOpenCreateModal = () => {
    setSelectedRequest(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (request) => {
    setSelectedRequest(request);
    setIsModalOpen(true);
  };

  const handleDeleteRequest = async (id) => {
    if (window.confirm('Are you sure you want to delete this approval request?')) {
      try {
        await deleteRequest(id);
        setRequests(requests.filter(r => r.id !== id));
      } catch (err) {
        console.error(err);
        alert(err.response?.data?.detail || 'Failed to delete request.');
      }
    }
  };

  const handleModalSubmit = async (formData) => {
    try {
      if (selectedRequest) {
        await updateRequest(selectedRequest.id, formData);
      } else {
        await createRequest(formData);
      }
      setIsModalOpen(false);
      loadRequests();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || 'Operation failed. Please try again.');
    }
  };

  const stats = {
    total: requests.length,
    pending: requests.filter(r => r.status === 'PENDING').length,
    approved: requests.filter(r => r.status === 'APPROVED').length,
    rejected: requests.filter(r => r.status === 'REJECTED').length,
  };

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>
      <Navbar />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '1.75rem', color: '#1e293b' }}>Requester Dashboard</h1>
            <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.9rem', color: '#64748b' }}>Manage and track your approval requests</p>
          </div>
          <button onClick={handleOpenCreateModal} style={{
            padding: '0.6rem 1.2rem',
            backgroundColor: '#3b82f6',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>New Request</button>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem'
        }}>
          {[
            { label: 'Total Requests', value: stats.total, color: '#475569' },
            { label: 'Pending', value: stats.pending, color: '#f59e0b' },
            { label: 'Approved', value: stats.approved, color: '#10b981' },
            { label: 'Rejected', value: stats.rejected, color: '#ef4444' }
          ].map((item, idx) => (
            <div key={idx} style={{
              backgroundColor: '#fff',
              padding: '1.25rem',
              borderRadius: '8px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem'
            }}>
              <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 'bold' }}>{item.label}</span>
              <span style={{ fontSize: '1.75rem', fontWeight: 'bold', color: item.color }}>{item.value}</span>
            </div>
          ))}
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
          <div><strong>User Profile Email:</strong> {user.email}</div>
          <div><strong>Your Unique ID (Provide this to reviewers):</strong> <code style={{ backgroundColor: '#f1f5f9', padding: '0.1rem 0.3rem', borderRadius: '3px' }}>{user.id}</code></div>
        </div>

        {/* Request Lists */}
        <div>
          <h2 style={{ fontSize: '1.25rem', color: '#1e293b', marginBottom: '1rem' }}>My Requests</h2>
          {error && <div style={{ color: '#ef4444', marginBottom: '1rem' }}>{error}</div>}
          
          {loading ? (
            <div>Loading requests...</div>
          ) : requests.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', color: '#64748b' }}>
              You have not created any requests yet. Click "New Request" to get started.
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
                  onEdit={handleOpenEditModal}
                  onDelete={handleDeleteRequest}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <RequestFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
        request={selectedRequest}
      />
    </div>
  );
};

export default RequesterDashboard;
