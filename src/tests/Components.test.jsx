import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import RequestCard from '../components/RequestCard';

describe('RequestCard Component Tests', () => {
  const mockRequest = {
    id: 'req-1',
    title: 'New Hardware Request',
    description: 'Developer laptop replacement',
    priority: 'HIGH',
    status: 'PENDING',
    reviewer_id: 'rev-uuid',
    updated_at: '2026-06-17T12:00:00Z',
    reviewer: { name: 'Bob Reviewer' },
    creator: { name: 'Alice Requester' }
  };

  it('renders request details, priority, and status badges correctly', () => {
    render(<RequestCard request={mockRequest} />);
    
    expect(screen.getByText('New Hardware Request')).toBeInTheDocument();
    expect(screen.getByText('Developer laptop replacement')).toBeInTheDocument();
    expect(screen.getByText('HIGH')).toBeInTheDocument();
    expect(screen.getByText('PENDING')).toBeInTheDocument();
    expect(screen.getByText(/Bob Reviewer/i)).toBeInTheDocument();
  });

  it('renders Edit and Delete buttons if callbacks are provided and status is PENDING', () => {
    const handleEdit = vi.fn();
    const handleDelete = vi.fn();
    
    render(<RequestCard request={mockRequest} onEdit={handleEdit} onDelete={handleDelete} />);
    
    const editBtn = screen.getByText('Edit');
    const deleteBtn = screen.getByText('Delete');
    
    expect(editBtn).toBeInTheDocument();
    expect(deleteBtn).toBeInTheDocument();
    
    fireEvent.click(editBtn);
    expect(handleEdit).toHaveBeenCalledWith(mockRequest);
    
    fireEvent.click(deleteBtn);
    expect(handleDelete).toHaveBeenCalledWith(mockRequest.id);
  });

  it('renders Process Review button if callback is provided and status is PENDING', () => {
    const handleReview = vi.fn();
    
    render(<RequestCard request={mockRequest} onReview={handleReview} />);
    
    const reviewBtn = screen.getByText('Process Review');
    expect(reviewBtn).toBeInTheDocument();
    
    fireEvent.click(reviewBtn);
    expect(handleReview).toHaveBeenCalledWith(mockRequest);
  });

  it('does NOT render edit, delete, or review buttons if status is APPROVED', () => {
    const approvedRequest = { ...mockRequest, status: 'APPROVED' };
    const handleEdit = vi.fn();
    const handleDelete = vi.fn();
    const handleReview = vi.fn();

    render(
      <RequestCard 
        request={approvedRequest} 
        onEdit={handleEdit} 
        onDelete={handleDelete} 
        onReview={handleReview} 
      />
    );

    expect(screen.queryByText('Edit')).not.toBeInTheDocument();
    expect(screen.queryByText('Delete')).not.toBeInTheDocument();
    expect(screen.queryByText('Process Review')).not.toBeInTheDocument();
  });
});
