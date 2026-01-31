import axios from "axios";

// Centralized axios instance for API with JWT token
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "",
  // Add withCredentials: true if using httpOnly cookies on backend
});

// Interceptor for injecting token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("quizToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
