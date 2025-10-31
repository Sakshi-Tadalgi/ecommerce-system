import axios from "axios";

// Create an Axios instance with common configurations

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 4000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to attach token conditionally
API.interceptors.request.use(
  (config) => {
    const NO_AUTH_URLS = ["/auth", "/users"];
    const token = localStorage.getItem("token");

    const isNoAuthUrl = NO_AUTH_URLS.some((url) =>
      config.url?.toLowerCase().startsWith(url)
    );

    if (!isNoAuthUrl && token && token !== "undefined" && token !== "null") {
      config.headers["x-auth-token"] = token;
    } else {
      console.warn("No valid token found; skipping auth header");
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
