import apiClient from './client';

export const createRequest = async (data) => {
  const response = await apiClient.post('/requests', data);
  return response.data;
};

export const getUserRequests = async () => {
  const response = await apiClient.get('/requests');
  return response.data;
};

export const getRequest = async (id) => {
  const response = await apiClient.get(`/requests/${id}`);
  return response.data;
};

export const updateRequest = async (id, data) => {
  const response = await apiClient.put(`/requests/${id}`, data);
  return response.data;
};

export const deleteRequest = async (id) => {
  const response = await apiClient.delete(`/requests/${id}`);
  return response.data;
};
