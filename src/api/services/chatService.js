import apiClient, { readableError } from '../client';
import { API_ENDPOINTS } from '../constants';
import { MessageModel } from '../models/message';

export const chatService = {
  async getMessages(ticketId) {
    try {
      if (!ticketId) throw new Error('Ticket ID is required');
      
      const response = await apiClient.get(API_ENDPOINTS.chat(ticketId));
      let data = response.data;
      
      if (Array.isArray(data)) {
        return data.map(json => MessageModel.fromJson(json));
      } else if (typeof data === 'object' && data !== null) {
        const list = data.data || data.messages || [];
        if (Array.isArray(list)) {
          return list.map(json => MessageModel.fromJson(json));
        }
      }
      throw new Error('Invalid response format: expected list');
    } catch (error) {
      throw new Error(readableError(error));
    }
  },

  async sendMessage(ticketId, content) {
    try {
      if (!ticketId) throw new Error('Ticket ID is required');
      if (!content || !content.trim()) throw new Error('Message content is required');

      const response = await apiClient.post(API_ENDPOINTS.chat(ticketId), {
        content: content.trim(),
      });

      let messageData = null;
      if (typeof response.data === 'object' && response.data !== null) {
        messageData = response.data.data || {
          id: response.data.id || response.data._id,
          content: response.data.content || response.data.text,
          ticketId: response.data.ticketId,
          senderId: response.data.senderId,
          senderRole: response.data.senderRole,
          senderName: response.data.senderName,
          createdAt: response.data.createdAt,
        };
      }

      return MessageModel.fromJson(messageData);
    } catch (error) {
      throw new Error(readableError(error));
    }
  },
};

export default chatService;