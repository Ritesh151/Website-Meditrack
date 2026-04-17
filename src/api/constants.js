const API_BASE_URL = 'http://localhost:5000';

const API_ENDPOINTS = {
  login: '/api/auth/login',
  register: '/api/auth/register',
  me: '/api/auth/me',
  hospitals: '/api/hospitals',
  tickets: '/api/tickets',
  adminTickets: '/api/tickets/admin',
  stats: '/api/tickets/stats',
  users: '/api/users',
  assignAdmin: '/api/users/assign-admin',
  chat: (ticketId) => `/api/chat/${ticketId}`,
};

export { API_BASE_URL, API_ENDPOINTS };