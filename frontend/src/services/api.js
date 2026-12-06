import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export function getErrorMessage(error, fallback = 'Something went wrong') {
  if (error.response && error.response.data && error.response.data.message) {
    return error.response.data.message;
  }
  if (error.message) {
    return error.message;
  }
  return fallback;
}

export async function fetchEmployees(params = {}) {
  const res = await api.get('/employees', { params });
  return res.data;
}

export async function fetchEmployeeStats() {
  const res = await api.get('/employees/stats');
  return res.data;
}

export async function createEmployee(employeeData) {
  const res = await api.post('/employees', employeeData);
  return res.data;
}

export async function updateEmployee(id, employeeData) {
  const res = await api.put(`/employees/${id}`, employeeData);
  return res.data;
}

export async function deleteEmployee(id) {
  const res = await api.delete(`/employees/${id}`);
  return res.data;
}

export async function fetchLeaves(params = {}) {
  const res = await api.get('/leaves', { params });
  return res.data;
}

export async function createLeave(leaveData) {
  const res = await api.post('/leaves', leaveData);
  return res.data;
}

export async function updateLeaveStatus(id, leaveStatus) {
  const res = await api.patch(`/leaves/${id}/status`, { leaveStatus });
  return res.data;
}

export async function deleteLeave(id) {
  const res = await api.delete(`/leaves/${id}`);
  return res.data;
}

export default api;
