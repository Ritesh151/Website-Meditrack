import apiClient, { readableError } from '../client';
import { API_ENDPOINTS } from '../constants';
import { HospitalModel } from '../models/hospital';

export const hospitalService = {
  async fetchHospitals() {
    try {
      const response = await apiClient.get(API_ENDPOINTS.hospitals);
      let data = response.data;
      
      if (Array.isArray(data)) {
        return data.map(json => HospitalModel.fromJson(json));
      } else if (typeof data === 'object' && data !== null) {
        const list = data.data || data.hospitals || [];
        if (Array.isArray(list)) {
          return list.map(json => HospitalModel.fromJson(json));
        }
      }
      return [];
    } catch (error) {
      throw new Error(readableError(error));
    }
  },

  async addHospital(name, type, address, city) {
    try {
      const response = await apiClient.post(API_ENDPOINTS.hospitals, {
        name,
        type,
        address,
        city,
      });
      let data = response.data;
      if (typeof data === 'object' && data !== null) {
        data = data.data || data;
      }
      return HospitalModel.fromJson(data);
    } catch (error) {
      throw new Error(readableError(error));
    }
  },

  async deleteHospital(id) {
    try {
      await apiClient.delete(`${API_ENDPOINTS.hospitals}/${id}`);
    } catch (error) {
      throw new Error(readableError(error));
    }
  },
};

export default hospitalService;