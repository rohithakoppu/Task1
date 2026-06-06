import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
      if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (data: { email: string; password: string }) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout'),
  setup: () => api.post('/auth/setup'),
};

export const projectsAPI = {
  getAll: (params?: Record<string, string | number>) => api.get('/projects', { params }),
  getFeatured: () => api.get('/projects/featured'),
  getOne: (id: string) => api.get(`/projects/${id}`),
  create: (data: FormData | Record<string, unknown>) => api.post('/projects', data),
  update: (id: string, data: FormData | Record<string, unknown>) => api.put(`/projects/${id}`, data),
  delete: (id: string) => api.delete(`/projects/${id}`),
};

export const skillsAPI = {
  getAll: (params?: Record<string, string>) => api.get('/skills', { params }),
  create: (data: Record<string, unknown>) => api.post('/skills', data),
  bulkCreate: (skills: Record<string, unknown>[]) => api.post('/skills/bulk', { skills }),
  update: (id: string, data: Record<string, unknown>) => api.put(`/skills/${id}`, data),
  delete: (id: string) => api.delete(`/skills/${id}`),
};

export const certificationsAPI = {
  getAll: (params?: Record<string, string>) => api.get('/certifications', { params }),
  create: (data: Record<string, unknown>) => api.post('/certifications', data),
  update: (id: string, data: Record<string, unknown>) => api.put(`/certifications/${id}`, data),
  delete: (id: string) => api.delete(`/certifications/${id}`),
};

export const messagesAPI = {
  send: (data: { name: string; email: string; subject: string; message: string }) => api.post('/messages', data),
  getAll: (params?: Record<string, string | number>) => api.get('/messages', { params }),
  markRead: (id: string) => api.patch(`/messages/${id}/read`),
  delete: (id: string) => api.delete(`/messages/${id}`),
};

export const userAPI = {
  getProfile: () => api.get('/user/profile'),
  updateProfile: (data: Record<string, unknown>) => api.put('/user/profile', data),
  updatePassword: (data: { currentPassword: string; newPassword: string }) => api.put('/user/password', data),
};

export const socialLinksAPI = {
  getAll: () => api.get('/social-links'),
  create: (data: Record<string, unknown>) => api.post('/social-links', data),
  update: (id: string, data: Record<string, unknown>) => api.put(`/social-links/${id}`, data),
  delete: (id: string) => api.delete(`/social-links/${id}`),
};

export default api;
