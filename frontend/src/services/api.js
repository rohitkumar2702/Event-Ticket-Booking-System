import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});


api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const authService = {
    login: (data) => api.post('/auth/login', data),
    register: (data) => api.post('/auth/register', data),
};

export const eventService = {
    getAllEvents: () => api.get('/events'),
    searchEvents: (params) => api.get('/events/search', { params }),
    bookTicket: (id, data) => api.post(`/events/${id}/book`, data),
};

export const bookingService = {
    getMyBookings: () => api.get('/bookings/me'),
    cancelBooking: (id) => api.post(`/bookings/${id}/cancel`),
};

export default api;