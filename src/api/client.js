import axios from 'axios';

export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'https://ecommerce-platform-backend-ka5m.onrender.com').replace(/\/$/, '');
export const http = axios.create({ baseURL: API_BASE_URL, headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, timeout: 25000 });

http.interceptors.request.use(config => {
  const token = sessionStorage.getItem('storeAdminToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

http.interceptors.response.use(response => response, error => {
  if (error.response?.status === 401 && !String(error.config?.url || '').includes('/auth/login')) {
    sessionStorage.removeItem('storeAdminToken');
    sessionStorage.removeItem('storeAdminUser');
    window.dispatchEvent(new Event('store-admin-session-expired'));
  }
  return Promise.reject(error);
});

export function errorMessage(error) {
  const data = error?.response?.data;
  if (typeof data === 'string') return data;
  if (data?.message) return data.message;
  if (data?.detail) return data.detail;
  if (data?.errors && typeof data.errors === 'object') return Object.values(data.errors).flat().join(' · ');
  if (error?.code === 'ECONNABORTED') return 'The request timed out. Please try again.';
  if (!error?.response) return 'Could not reach the backend. Check the API URL and network connection.';
  return `Request failed (${error.response.status}). The backend did not provide a readable error message.`;
}
