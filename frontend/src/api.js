import axios from "axios";

const isDev = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || (isDev ? "http://localhost:5000/api" : "/api"),
  headers: {
    "Content-Type": "application/json",
  },
});

// Auto-inject JWT Bearer Token if it exists in localStorage
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default API;
