import apiClient from './client';

export const getPendingRequests = async () => {
  const response = await apiClient.get('/reviewer/requests');
  return response.data;
};

export const approveRequest = async (id, comments) => {
  const response = await apiClient.post(`/reviewer/requests/${id}/approve`, { comments });
  return response.data;
};

export const rejectRequest = async (id, comments) => {
  const response = await apiClient.post(`/reviewer/requests/${id}/reject`, { comments });
  return response.data;
};
