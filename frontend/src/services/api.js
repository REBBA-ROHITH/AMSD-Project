import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// AUTO-ATTACH TOKEN TO EVERY REQUEST
API.interceptors.request.use(
  (config) => {
    const adminToken = localStorage.getItem("adminToken");
    const studentToken = localStorage.getItem("studentToken");

    // Fix: check adminToken first to avoid student token overriding admin requests
    const token = adminToken || studentToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
