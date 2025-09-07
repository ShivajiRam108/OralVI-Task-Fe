import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://oralvi-task-be.onrender.com',
  withCredentials: true
});
