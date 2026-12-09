import axios from 'axios';
const api = axios.create({ baseURL: '/api/v1' });
api.interceptors.request.use(config => {
  const token = localStorage.getItem('pulseworks_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
export const messageOf = error => error?.response?.data?.message || error?.message || 'Something went wrong.';
export default api;
