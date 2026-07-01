import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

// ─── Services ───────────────────────────────────────────────
export const getServices = () => API.get('/services');

// ─── Portfolio ──────────────────────────────────────────────
export const getPortfolio = () => API.get('/portfolio');

// ─── Stats ──────────────────────────────────────────────────
export const getStats = () => API.get('/stats');

// ─── Contact / Consultation booking ────────────────────────
export const submitConsultation = (data) => API.post('/contact', data);

export default API;
