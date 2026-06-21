import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api"
});

// ✅ THIS IS THE KEY PART
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    console.log("Token being sent:", token); // debug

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