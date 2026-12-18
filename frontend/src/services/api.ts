
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(
      new Error(
        error.response?.data?.message || "Something went wrong"
      )
    );
  }
);

export default API;
