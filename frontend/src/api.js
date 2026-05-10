import axios from "axios";

// read backend URL from .env
const API_URL = import.meta.env.VITE_API_URL;

// create reusable axios instance
export const api = axios.create({
  baseURL: API_URL,
});

// attach JWT token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// handle expired/invalid token globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);