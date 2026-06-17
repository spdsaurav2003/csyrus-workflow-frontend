import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import ReviewerDashboard from '../pages/ReviewerDashboard';
import { AuthContext } from '../context/AuthContext';
import * as reviewerApi from '../api/reviewerApi';

// Mock reviewerApi module
vi.mock('../api/reviewerApi', () => ({
  getPendingRequests: vi.fn(),
  approveRequest: vi.fn(),
  rejectRequest: vi.fn(),
}));

describe('ReviewerDashboard Flows', () => {
  const mockAuthValue = {
    user: { id: 'reviewer-user-uuid', name: 'Bob Reviewer', email: 'bob@example.com', role: 'Reviewer' },
    loading: false
  };

  const mockPendingRequests = [
    {
      id: 'req-1',
      title: 'Budget Approval Q3',
      description: 'Q3 marketing budget allocation',
      priority: 'HIGH',
      status: 'PENDING',
      reviewer_id: 'reviewer-user-uuid',
      updated_at: '2026-06-17T12:00:00Z',
      reviewer: { name: 'Bob Reviewer' },
      creator: { name: 'Alice Requester' }
    }
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetches and displays assigned pending requests', async () => {
    reviewerApi.getPendingRequests.mockResolvedValue(mockPendingRequests);

    render(
      <AuthContext.Provider value={mockAuthValue}>
        <MemoryRouter>
          <ReviewerDashboard />
        </MemoryRouter>
      </AuthContext.Provider>
    );

    expect(screen.getByText(/Loading requests.../i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Budget Approval Q3')).toBeInTheDocument();
      expect(screen.getByText('Q3 marketing budget allocation')).toBeInTheDocument();
    });
  });

  it('handles the Approve Request flow successfully', async () => {
    reviewerApi.getPendingRequests.mockResolvedValue(mockPendingRequests);
    reviewerApi.approveRequest.mockResolvedValue({ id: 'action-uuid', action: 'APPROVED' });

    render(
      <AuthContext.Provider value={mockAuthValue}>
        <MemoryRouter>
          <ReviewerDashboard />
        </MemoryRouter>
      </AuthContext.Provider>
    );

    await waitFor(() => {
      expect(screen.getByText('Budget Approval Q3')).toBeInTheDocument();
    });

    const reviewBtn = screen.getByText('Process Review');
    fireEvent.click(reviewBtn);

    expect(screen.getByText('Review Approval Request')).toBeInTheDocument();

    const commentsInput = screen.getByPlaceholderText(/Provide comments for your decision.../i);
    const approveBtn = screen.getByText('Approve');

    fireEvent.change(commentsInput, { target: { value: 'Approved, allocation matches targets.' } });
    fireEvent.click(approveBtn);

    await waitFor(() => {
      expect(reviewerApi.approveRequest).toHaveBeenCalledWith('req-1', 'Approved, allocation matches targets.');
    });
  });

  it('handles the Reject Request flow successfully', async () => {
    reviewerApi.getPendingRequests.mockResolvedValue(mockPendingRequests);
    reviewerApi.rejectRequest.mockResolvedValue({ id: 'action-uuid-2', action: 'REJECTED' });

    render(
      <AuthContext.Provider value={mockAuthValue}>
        <MemoryRouter>
          <ReviewerDashboard />
        </MemoryRouter>
      </AuthContext.Provider>
    );

    await waitFor(() => {
      expect(screen.getByText('Budget Approval Q3')).toBeInTheDocument();
    });

    const reviewBtn = screen.getByText('Process Review');
    fireEvent.click(reviewBtn);

    const commentsInput = screen.getByPlaceholderText(/Provide comments for your decision.../i);
    const rejectBtn = screen.getByText('Reject');

    fireEvent.change(commentsInput, { target: { value: 'Rejected, please provide breakdown.' } });
    fireEvent.click(rejectBtn);

    await waitFor(() => {
      expect(reviewerApi.rejectRequest).toHaveBeenCalledWith('req-1', 'Rejected, please provide breakdown.');
    });
  });
});
