import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'; // adjust if your backend port differs

export const listApps = async (params = {}) => {
  const res = await axios.get(`${API_URL}/applications`, { params });
  return res.data;
};

export const createApp = async (data) => {
  const res = await axios.post(`${API_URL}/applications`, data);
  return res.data;
};

export const updateApp = async (id, data) => {
  const res = await axios.put(`${API_URL}/applications/${id}`, data);
  return res.data;
};

export const deleteApp = async (id) => {
  await axios.delete(`${API_URL}/applications/${id}`);
};

export const fetchStats = async () => {
  const res = await axios.get(`${API_URL}/stats`);
  return res.data;
};
