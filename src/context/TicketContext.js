import React, { createContext, useContext, useState, useCallback } from 'react';
import { ticketService } from '../api/ticketService';

const TicketContext = createContext(null);

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);
  const [pendingTickets, setPendingTickets] = useState([]);
  const [stats, setStats] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState(null);

  const filteredTickets = searchQuery
    ? tickets.filter(t => 
        t.issueTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.caseNumber.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : tickets;

  const loadTickets = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await ticketService.getTickets();
      setTickets(data);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadAdminTickets = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await ticketService.getAdminTickets();
      setTickets(data);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadPendingTickets = useCallback(async () => {
    try {
      const data = await ticketService.getTickets();
      setPendingTickets(data.filter(t => t.status === 'pending'));
    } catch (err) {
      console.error('Error loading pending tickets:', err);
    }
  }, []);

  const createTicket = useCallback(async (issueTitle, description, options = {}) => {
    setIsLoading(true);
    setError(null);
    try {
      const ticket = await ticketService.createTicket({
        issueTitle,
        description,
        ...options
      });
      setTickets(prev => [ticket, ...prev]);
      if (isAdmin) {
        await loadAdminTickets();
      } else {
        await loadTickets();
      }
      return ticket;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [isAdmin, loadAdminTickets, loadTickets]);

  const updateStatus = useCallback(async (id, status) => {
    setIsLoading(true);
    setError(null);
    try {
      await ticketService.updateTicketStatus(id, status);
      if (isAdmin) {
        await loadAdminTickets();
      } else {
        await loadTickets();
      }
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [isAdmin, loadAdminTickets, loadTickets]);

  const replyToTicket = useCallback(async (id, replyData) => {
    setIsLoading(true);
    setError(null);
    try {
      await ticketService.replyToTicket(id, replyData);
      if (isAdmin) {
        await loadAdminTickets();
      } else {
        await loadTickets();
      }
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [isAdmin, loadAdminTickets, loadTickets]);

  const deleteTicket = useCallback(async (id) => {
    setIsLoading(true);
    setError(null);
    try {
      await ticketService.deleteTicket(id);
      setTickets(prev => prev.filter(t => t._id !== id && t.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getTicketDetails = useCallback(async (id) => {
    setIsLoading(true);
    setError(null);
    try {
      const ticket = await ticketService.getTicketDetails(id);
      return ticket;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadStats = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await ticketService.getTickets();
      setStats({
        total: data.length,
        pending: data.filter(t => t.status === 'pending').length,
        assigned: data.filter(t => t.status === 'assigned').length,
        resolved: data.filter(t => t.status === 'resolved').length,
      });
    } catch (err) {
      console.error('Error loading stats:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value = {
    tickets: filteredTickets,
    pendingTickets,
    stats,
    isLoading,
    error,
    searchQuery,
    isAdmin,
    setSearchQuery,
    setIsAdmin,
    loadTickets,
    loadAdminTickets,
    loadPendingTickets,
    createTicket,
    updateStatus,
    replyToTicket,
    deleteTicket,
    getTicketDetails,
    loadStats,
  };

  return (
    <TicketContext.Provider value={value}>
      {children}
    </TicketContext.Provider>
  );
};

export const useTickets = () => {
  const context = useContext(TicketContext);
  if (!context) {
    throw new Error('useTickets must be used within a TicketProvider');
  }
  return context;
};

export default TicketContext;