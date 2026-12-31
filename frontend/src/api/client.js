import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 20000,
});

// Attach the token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  // The full backend JSON: { success, message, data, ... }
  (response) => response.data,
  (error) => {
    const status = error.response?.status;
    const isLogin = error.config?.url === "/api/auth/login";

    // Log in again if the token is expired or invalid
    if (status === 401 && !isLogin) {
      const isAdmin = localStorage.getItem("user")?.includes('"role":"admin"');
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.assign(isAdmin ? "/admin/login" : "/login");
    }

    return Promise.reject({
      status,
      message: error.response?.data?.message || "Could not reach the server",
      errors: error.response?.data?.errors || {},
    });
  }
);

export default api;
