import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { chatService } from '../api/chatService';

const ChatContext = createContext(null);

const POLL_INTERVAL = 5000;

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentTicketId, setCurrentTicketId] = useState(null);
  const pollingRef = useRef(null);

  const loadMessages = useCallback(async (ticketId) => {
    if (isLoading) return;
    
    setIsLoading(true);
    setCurrentTicketId(ticketId);
    setError(null);
    
    try {
      const data = await chatService.getMessages(ticketId);
      
      // Normalize message fields to handle backend variations
      const normalizedMessages = data.map(msg => ({
        id: msg._id || msg.id,
        ticketId: msg.ticketId || msg.ticket?._id || msg.ticket?.id,
        senderId: msg.senderId || msg.sender?._id || msg.sender?.id || msg.sender,
        senderRole: msg.senderRole || (msg.sender?.role || ''),
        senderName: msg.senderName || msg.sender?.name || 'Unknown',
        text: msg.text || msg.content || '',
        createdAt: msg.createdAt,
      }));
      
      setMessages(normalizedMessages);
    } catch (err) {
      setError(err.message);
      setMessages([]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const startPolling = useCallback((ticketId) => {
    stopPolling();
    setCurrentTicketId(ticketId);
    loadMessages(ticketId);
    
    pollingRef.current = setInterval(() => {
      pollMessages(ticketId);
    }, POLL_INTERVAL);
  }, [loadMessages]);

  const pollMessages = useCallback(async (ticketId) => {
    if (isLoading) return;
    
    try {
      const newMessages = await chatService.getMessages(ticketId);
      
      // Normalize message fields
      const normalizedMessages = newMessages.map(msg => ({
        id: msg._id || msg.id,
        ticketId: msg.ticketId || msg.ticket?._id || msg.ticket?.id,
        senderId: msg.senderId || msg.sender?._id || msg.sender?.id || msg.sender,
        senderRole: msg.senderRole || (msg.sender?.role || ''),
        senderName: msg.senderName || msg.sender?.name || 'Unknown',
        text: msg.text || msg.content || '',
        createdAt: msg.createdAt,
      }));
      
      let hasChanges = false;
      const existingIds = new Set(messages.map(m => m.id));
      
      for (const msg of normalizedMessages) {
        if (!existingIds.has(msg.id)) {
          setMessages(prev => [...prev, msg]);
          hasChanges = true;
        }
      }
      
      if (hasChanges) {
        setMessages(prev => [...prev].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)));
      }
    } catch (err) {
      console.log('Polling error (non-critical):', err);
    }
  }, [messages, isLoading]);

  const stopPolling = useCallback(() => {
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
      pollingRef.current = null;
    }
  }, []);

  const sendMessage = useCallback(async (ticketId, content) => {
    if (!content || !content.trim()) {
      setError('Message cannot be empty');
      return false;
    }

    try {
      const newMessage = await chatService.sendMessage(ticketId, content.trim());
      
      // Normalize the new message
      const normalizedMessage = {
        id: newMessage._id || newMessage.id,
        ticketId: newMessage.ticketId || newMessage.ticket?._id || newMessage.ticket?.id,
        senderId: newMessage.senderId || newMessage.sender?._id || newMessage.sender?.id || newMessage.sender,
        senderRole: newMessage.senderRole || (newMessage.sender?.role || ''),
        senderName: newMessage.senderName || newMessage.sender?.name || 'Unknown',
        text: newMessage.text || newMessage.content || '',
        createdAt: newMessage.createdAt,
      };
      
      const exists = messages.some(m => m.id === normalizedMessage.id);
      if (!exists) {
        setMessages(prev => [...prev, normalizedMessage].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)));
      }
      
      setError(null);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }, [messages]);

  const refreshMessages = useCallback(async () => {
    if (currentTicketId) {
      setError(null);
      await loadMessages(currentTicketId);
    }
  }, [currentTicketId, loadMessages]);

  const isMessageFromCurrentUser = useCallback((message, currentUserId) => {
    if (!currentUserId) return false;
    return message.senderId === currentUserId;
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
    setCurrentTicketId(null);
    setError(null);
    stopPolling();
  }, [stopPolling]);

  useEffect(() => {
    return () => stopPolling();
  }, [stopPolling]);

  const value = {
    messages,
    isLoading,
    error,
    loadMessages,
    startPolling,
    stopPolling,
    sendMessage,
    refreshMessages,
    isMessageFromCurrentUser,
    clearMessages,
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

export default ChatContext;