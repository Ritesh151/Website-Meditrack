import apiClient, { readableError } from '../client';
import { API_ENDPOINTS } from '../constants';
import { UserModel } from '../models/user';

export const authService = {
  async login(email, password) {
    try {
      const response = await apiClient.post(API_ENDPOINTS.login, {
        email: email.trim(),
        password,
      });
      const userData = UserModel.fromJson(response.data);
      if (userData.token) {
        localStorage.setItem('token', userData.token);
        localStorage.setItem('user', JSON.stringify(userData));
      }
      return userData;
    } catch (error) {
      throw new Error(readableError(error));
    }
  },

  async getMe() {
    try {
      const response = await apiClient.get(API_ENDPOINTS.me);
      const userData = UserModel.fromJson(response.data);
      localStorage.setItem('user', JSON.stringify(userData));
      return userData;
    } catch (error) {
      throw new Error(readableError(error));
    }
  },

  async register(name, email, password, hospitalId) {
    try {
      const response = await apiClient.post(API_ENDPOINTS.register, {
        name: name.trim(),
        email: email.trim(),
        password,
        hospitalId: hospitalId.trim(),
      });
      const userData = UserModel.fromJson(response.data);
      if (userData.token) {
        localStorage.setItem('token', userData.token);
        localStorage.setItem('user', JSON.stringify(userData));
      }
      return userData;
    } catch (error) {
      throw new Error(readableError(error));
    }
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};

export default authService;