import axiosClient from './axiosClient';

export const chatService = {
  getMessages: async (ticketId) => {
    const response = await axiosClient.get(`/api/chat/${ticketId}`);
    return response.data;
  },

  sendMessage: async (ticketId, content) => {
    const response = await axiosClient.post(`/api/chat/${ticketId}`, {
      content,
    });
    return response.data;
  },
};
