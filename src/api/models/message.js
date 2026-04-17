export class MessageModel {
  static fromJson(json) {
    const parseSenderId = (value) => {
      if (typeof value === 'object' && value !== null) return value._id || value.id || '';
      return value || '';
    };

    const parseTicketId = (value) => {
      if (typeof value === 'object' && value !== null) return value._id || value.id || '';
      return value || '';
    };

    const getSenderName = (sender, senderName) => {
      if (senderName) return senderName;
      if (typeof sender === 'object' && sender !== null) return sender.name || '';
      return '';
    };

    return {
      id: json._id || json.id || '',
      ticketId: parseTicketId(json.ticketId) || parseTicketId(json.ticket) || '',
      senderId: parseSenderId(json.senderId) || parseSenderId(json.sender) || '',
      senderRole: json.senderRole || '',
      senderName: getSenderName(json.sender, json.senderName),
      text: json.text || json.content || '',
      createdAt: new Date(json.createdAt || Date.now()),
    };
  }

  static toJson(message) {
    return {
      id: message.id,
      ticketId: message.ticketId,
      senderId: message.senderId,
      senderRole: message.senderRole,
      senderName: message.senderName,
      text: message.text,
      createdAt: message.createdAt.toISOString(),
    };
  }
}

export default MessageModel;