import axiosClient from './axiosClient';

export const authService = {
  login: async (email, password) => {
    const response = await axiosClient.post('/api/auth/login', {
      email,
      password,
    });
    return response.data;
  },

  register: async (userData) => {
    const response = await axiosClient.post('/api/auth/register', userData);
    return response.data;
  },

  getMe: async () => {
    const response = await axiosClient.get('/api/auth/me');
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};
