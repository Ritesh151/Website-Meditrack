import axiosClient from './axiosClient';

export const ticketService = {
  getTickets: async () => {
    const response = await axiosClient.get('/api/tickets');
    return response.data;
  },

  getAdminTickets: async () => {
    const response = await axiosClient.get('/api/tickets/admin');
    return response.data;
  },

  getTicketDetails: async (ticketId) => {
    const response = await axiosClient.get(`/api/tickets/${ticketId}`);
    return response.data;
  },

  createTicket: async (ticketData) => {
    const response = await axiosClient.post('/api/tickets', ticketData);
    return response.data;
  },

  updateTicketStatus: async (ticketId, status) => {
    const response = await axiosClient.patch(`/api/tickets/${ticketId}/status`, {
      status,
    });
    return response.data;
  },

  assignTicket: async (ticketId, adminId) => {
    const response = await axiosClient.patch(`/api/tickets/${ticketId}/assign`, {
      adminId,
    });
    return response.data;
  },

  replyToTicket: async (ticketId, replyData) => {
    const response = await axiosClient.patch(`/api/tickets/${ticketId}/reply`, replyData);
    return response.data;
  },

  deleteTicket: async (ticketId) => {
    const response = await axiosClient.delete(`/api/tickets/${ticketId}`);
    return response.data;
  },
};
