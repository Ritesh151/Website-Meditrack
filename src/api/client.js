import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
      return Promise.reject(error);
    }
    
    console.error('API Error:', error.response?.status, error.message);
    const errorMessage = getReadableError(error);
    return Promise.reject(new Error(errorMessage));
  }
);

function getReadableError(error) {
  const status = error.response?.status;
  const data = error.response?.data;
  
  switch (status) {
    case 404:
      return 'Resource not found (404): The requested endpoint does not exist';
    case 401:
      return 'Unauthorized (401): Please login to access this resource';
    case 403:
      return 'Forbidden (403): You do not have permission to access this resource';
    case 500:
      return 'Server Error (500): Internal server error occurred';
    case 409:
      return 'Conflict (409): Resource conflict detected';
    default:
      break;
  }
  
  if (data?.message) {
    return `[${status}] ${data.message}`;
  }
  if (data?.error) {
    return `[${status}] ${data.error}`;
  }
  
  return error.message || 'Network error occurred';
}

export const authAPI = {
  login: (credentials) => apiClient.post('/auth/login', credentials),
  register: (userData) => apiClient.post('/auth/register', userData),
  getMe: () => apiClient.get('/auth/me'),
};

export const ticketsAPI = {
  getTickets: () => apiClient.get('/tickets'),
  getTicketDetails: (id) => apiClient.get(`/tickets/${id}`),
  createTicket: (data) => apiClient.post('/tickets', data),
  replyToTicket: (id, data) => apiClient.patch(`/tickets/${id}/reply`, data),
  updateStatus: (id, status) => apiClient.patch(`/tickets/${id}/status`, { status }),
};

export const chatAPI = {
  getMessages: (ticketId) => apiClient.get(`/chat/${ticketId}`),
  sendMessage: (ticketId, text) => apiClient.post(`/chat/${ticketId}`, { text }),
};

export const usersAPI = {
  getUsers: () => apiClient.get('/users'),
};

export const hospitalsAPI = {
  getHospitals: () => apiClient.get('/hospitals'),
};

export default apiClient;