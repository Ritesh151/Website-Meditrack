import apiClient, { readableError } from '../client';
import { API_ENDPOINTS } from '../constants';
import { UserModel } from '../models/user';

export const userService = {
  async fetchAdmins() {
    try {
      const response = await apiClient.get(API_ENDPOINTS.users);
      let data = response.data;
      
      if (Array.isArray(data)) {
        return data.map(json => UserModel.fromJson(json));
      } else if (typeof data === 'object' && data !== null) {
        const list = data.data || data.users || [];
        if (Array.isArray(list)) {
          return list.map(json => UserModel.fromJson(json));
        }
      }
      return [];
    } catch (error) {
      throw new Error(readableError(error));
    }
  },

  async assignAdmin({ name, email, password, hospitalId }) {
    try {
      await apiClient.post(API_ENDPOINTS.assignAdmin, {
        name,
        email,
        password,
        hospitalId,
      });
    } catch (error) {
      throw new Error(readableError(error));
    }
  },
};

export default userService;