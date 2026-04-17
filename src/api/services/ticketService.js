import apiClient, { readableError } from '../client';
import { API_ENDPOINTS } from '../constants';
import { TicketModel, TicketHistory, TicketReply } from '../models/ticket';

export const ticketService = {
  async fetchTickets() {
    try {
      const response = await apiClient.get(API_ENDPOINTS.tickets);
      let data = response.data;
      
      if (Array.isArray(data)) {
        return data.map(json => TicketModel.fromJson(json));
      } else if (typeof data === 'object' && data !== null) {
        const list = data.data || data.tickets || [];
        if (Array.isArray(list)) {
          return list.map(json => TicketModel.fromJson(json));
        }
      }
      throw new Error('Invalid response format: expected list');
    } catch (error) {
      throw new Error(readableError(error));
    }
  },

  async fetchAdminTickets() {
    try {
      const response = await apiClient.get(API_ENDPOINTS.adminTickets);
      let data = response.data;
      
      if (Array.isArray(data)) {
        return data.map(json => TicketModel.fromJson(json));
      } else if (typeof data === 'object' && data !== null) {
        const list = data.data || data.tickets || [];
        if (Array.isArray(list)) {
          return list.map(json => TicketModel.fromJson(json));
        }
      }
      throw new Error('Invalid response format: expected list');
    } catch (error) {
      throw new Error(readableError(error));
    }
  },

  async fetchPendingTickets() {
    try {
      const response = await apiClient.get(`${API_ENDPOINTS.tickets}/pending`);
      let data = response.data;
      
      if (Array.isArray(data)) {
        return data.map(json => TicketModel.fromJson(json));
      } else if (typeof data === 'object' && data !== null) {
        const list = data.data || data.tickets || [];
        if (Array.isArray(list)) {
          return list.map(json => TicketModel.fromJson(json));
        }
      }
      return [];
    } catch (error) {
      return [];
    }
  },

  async createTicket(issueTitle, description, { priority = 'medium', category = 'general_inquiry', hospitalId } = {}) {
    try {
      const requestData = {
        issueTitle,
        description,
        priority,
        category,
      };
      if (hospitalId) requestData.hospitalId = hospitalId;

      const response = await apiClient.post(API_ENDPOINTS.tickets, requestData);
      
      let ticketData = null;
      if (typeof response.data === 'object' && response.data !== null) {
        ticketData = response.data.data || response.data.ticket || response.data;
      }
      
      if (!ticketData || (!ticketData.id && !ticketData._id)) {
        throw new Error('Invalid response format - no ticket data found');
      }
      
      return TicketModel.fromJson(ticketData);
    } catch (error) {
      throw new Error(readableError(error));
    }
  },

  async assignTicket(id, adminId) {
    try {
      await apiClient.patch(`${API_ENDPOINTS.tickets}/${id}/assign`, { adminId });
    } catch (error) {
      throw new Error(readableError(error));
    }
  },

  async updateTicket(id, status) {
    try {
      const normalizedStatus = status.replaceAll('-', '_');
      await apiClient.patch(`${API_ENDPOINTS.tickets}/${id}/status`, { status: normalizedStatus });
    } catch (error) {
      throw new Error(readableError(error));
    }
  },

  async replyToTicket(id, replyData) {
    try {
      await apiClient.patch(`${API_ENDPOINTS.tickets}/${id}/reply`, replyData);
    } catch (error) {
      throw new Error(readableError(error));
    }
  },

  async fetchTicketDetails(id) {
    try {
      const response = await apiClient.get(`${API_ENDPOINTS.tickets}/${id}`);
      let data = response.data;
      
      if (typeof data === 'object' && data !== null) {
        data = data.data || data;
      }
      
      return TicketModel.fromJson(data);
    } catch (error) {
      throw new Error(readableError(error));
    }
  },

  async deleteTicket(id) {
    try {
      await apiClient.delete(`${API_ENDPOINTS.tickets}/${id}`);
    } catch (error) {
      throw new Error(readableError(error));
    }
  },

  async fetchStats() {
    try {
      const response = await apiClient.get(API_ENDPOINTS.stats);
      return typeof response.data === 'object' ? response.data : {};
    } catch (error) {
      return {
        totalTickets: 0,
        totalHospitals: 0,
        statsByType: { gov: 0, private: 0, semi: 0 },
      };
    }
  },
};

export default ticketService;