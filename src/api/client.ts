import axios from "axios";

const API_BASE_URL = process.env.VITE_API_BASE_URL || "http://localhost:3010";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Important for cookies (JWT)
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // You can add auth token here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      console.log("Unauthorized, redirecting to login...");
      // You can dispatch logout action here
    }
    return Promise.reject(error);
  }
);

export default apiClient;
