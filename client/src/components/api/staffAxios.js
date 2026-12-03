import axios from 'axios';

<<<<<<< HEAD
const API_BASE = import.meta.env.VITE_API_BASE || 'https://careal-backend.onrender.com/api';
=======
import { API_BASE } from '../../config.js';
>>>>>>> 80deeda01800dc177100ef3885968af9223843f8

const staffAxios = axios.create({ baseURL: API_BASE });

staffAxios.interceptors.request.use((config) => {
  const token = localStorage.getItem('staff_token');
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  // Deliberately does NOT read careal_token
  return config;
});

export default staffAxios;
