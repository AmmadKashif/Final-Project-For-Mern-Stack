import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to add user ID to headers
api.interceptors.request.use(
  (config) => {
    const userId = localStorage.getItem('userId');
    if (userId) {
      config.headers['x-user-id'] = userId;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('userId');
      localStorage.removeItem('userEmail');
      localStorage.removeItem('userName');
      window.location.href = '/auth';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  getProfile: (userId) => api.get(`/auth/profile/${userId}`),
  updateProfile: (userId, data) => api.put(`/auth/profile/${userId}`, data)
};

// Payment APIs
export const paymentAPI = {
  getPricing: () => api.get('/payment/pricing'),
  createPaymentIntent: (data) => api.post('/payment/create-payment-intent', data),
  createSubscription: (data) => api.post('/payment/create-subscription', data),
  getMembership: (userId) => api.get(`/payment/membership/${userId}`),
  cancelSubscription: (membershipId) => api.post(`/payment/cancel-subscription/${membershipId}`),
  handleWebhook: (data) => api.post('/payment/webhook', data)
};

// Membership APIs
export const membershipAPI = {
  getMembershipDetails: (userId) => api.get(`/membership/details/${userId}`),
  upgradeMembership: (data) => api.post('/membership/upgrade', data),
  downgradeMembership: (userId) => api.post(`/membership/downgrade/${userId}`)
};

// Admin APIs
export const adminAPI = {
  getDashboardStats: () => {
    const adminSecret = localStorage.getItem('adminSecret');
    return api.get('/admin/dashboard', {
      headers: { 'x-admin-secret': adminSecret }
    });
  },
  getAllUsers: () => {
    const adminSecret = localStorage.getItem('adminSecret');
    return api.get('/admin/users', {
      headers: { 'x-admin-secret': adminSecret }
    });
  },
  getUserDetails: (userId) => {
    const adminSecret = localStorage.getItem('adminSecret');
    return api.get(`/admin/user/${userId}`, {
      headers: { 'x-admin-secret': adminSecret }
    });
  },
  getAllMemberships: () => {
    const adminSecret = localStorage.getItem('adminSecret');
    return api.get('/admin/memberships', {
      headers: { 'x-admin-secret': adminSecret }
    });
  },
  getRevenueAnalytics: () => {
    const adminSecret = localStorage.getItem('adminSecret');
    return api.get('/admin/analytics/revenue', {
      headers: { 'x-admin-secret': adminSecret }
    });
  },
  toggleUserPremiumStatus: (userId) => {
    const adminSecret = localStorage.getItem('adminSecret');
    return api.put(`/admin/user/${userId}/toggle-premium`, {}, {
      headers: { 'x-admin-secret': adminSecret }
    });
  },
  deleteUser: (userId) => {
    const adminSecret = localStorage.getItem('adminSecret');
    return api.delete(`/admin/user/${userId}`, {
      headers: { 'x-admin-secret': adminSecret }
    });
  }
};

export default api;
