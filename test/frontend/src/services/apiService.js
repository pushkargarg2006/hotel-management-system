import axios from 'axios';
import authService from './authService';

const API_BASE_URL = '/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth header to all requests
api.interceptors.request.use(
  (config) => {
    const authHeader = authService.getAuthHeader();
    if (authHeader.Authorization) {
      config.headers.Authorization = authHeader.Authorization;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      authService.logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Admin API calls
export const adminAPI = {
  createRoom: (roomData) => api.post('/admin/rooms', roomData),
  updateRoom: (roomId, roomData) => api.put(`/admin/rooms/${roomId}`, roomData),
  getRoomById: (roomId) => api.get(`/admin/rooms/${roomId}`),
};

// User API calls
export const userAPI = {
  getAllRooms: () => api.get('/user/rooms'),
  searchRooms: (searchData) => api.post('/user/rooms/search', searchData),
  checkAvailability: (roomId, checkInDate, checkOutDate) =>
    api.get(`/user/rooms/${roomId}/availability`, {
      params: { checkInDate, checkOutDate },
    }),
  createBooking: (bookingData) => api.post('/user/bookings', bookingData),
  getUserBookings: () => api.get('/user/bookings'),
  getBookingById: (bookingId) => api.get(`/user/bookings/${bookingId}`),
  cancelBooking: (bookingId) => api.put(`/user/bookings/${bookingId}/cancel`),
};

export default api;

