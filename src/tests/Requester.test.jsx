import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import RequesterDashboard from '../pages/RequesterDashboard';
import { AuthContext } from '../context/AuthContext';
import * as requestsApi from '../api/requestsApi';

// Mock requestsApi module
vi.mock('../api/requestsApi', () => ({
  getUserRequests: vi.fn(),
  createRequest: vi.fn(),
  updateRequest: vi.fn(),
  deleteRequest: vi.fn(),
}));

describe('RequesterDashboard Flows', () => {
  const mockAuthValue = {
    user: { id: 'req-user-uuid', name: 'Alice Requester', email: 'alice@example.com', role: 'Requester' },
    loading: false
  };

  const mockRequests = [
    {
      id: 'req-1',
      title: 'Laptop Approval',
      description: 'MacBook for dev work',
      priority: 'MEDIUM',
      status: 'PENDING',
      reviewer_id: 'rev-uuid-1',
      updated_at: '2026-06-17T12:00:00Z',
      reviewer: { name: 'Bob Reviewer' },
      creator: { name: 'Alice Requester' }
    }
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetches and displays user requests and statistics', async () => {
    requestsApi.getUserRequests.mockResolvedValue(mockRequests);

    render(
      <AuthContext.Provider value={mockAuthValue}>
        <MemoryRouter>
          <RequesterDashboard />
        </MemoryRouter>
      </AuthContext.Provider>
    );

    expect(screen.getByText(/Loading requests.../i)).toBeInTheDocument();
    
    await waitFor(() => {
      expect(screen.getByText('Laptop Approval')).toBeInTheDocument();
    });

    expect(screen.getByText('Total Requests')).toBeInTheDocument();
    expect(screen.getAllByText('1')).toHaveLength(2); // Total count is 1, Pending count is 1
  });

  it('handles the Create Request flow successfully', async () => {
    requestsApi.getUserRequests.mockResolvedValue([]);
    requestsApi.createRequest.mockResolvedValue({ id: 'new-req-uuid', status: 'PENDING' });

    render(
      <AuthContext.Provider value={mockAuthValue}>
        <MemoryRouter>
          <RequesterDashboard />
        </MemoryRouter>
      </AuthContext.Provider>
    );

    const createBtn = screen.getByText('New Request');
    fireEvent.click(createBtn);

    expect(screen.getByText('New Approval Request')).toBeInTheDocument();

    const titleInput = screen.getByPlaceholderText(/e.g. Purchase order approval/i);
    const descInput = screen.getByPlaceholderText(/Context and reason for this request.../i);
    const reviewerInput = screen.getByPlaceholderText(/e.g. 550e8400-e29b-41d4-a716-446655440000/i);
    const submitBtn = screen.getByText('Submit');

    fireEvent.change(titleInput, { target: { value: 'New Test Request' } });
    fireEvent.change(descInput, { target: { value: 'This is a test request description' } });
    fireEvent.change(reviewerInput, { target: { value: '550e8400-e29b-41d4-a716-446655440000' } });

    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(requestsApi.createRequest).toHaveBeenCalledWith({
        title: 'New Test Request',
        description: 'This is a test request description',
        priority: 'MEDIUM',
        reviewer_id: '550e8400-e29b-41d4-a716-446655440000'
      });
    });
  });
});
