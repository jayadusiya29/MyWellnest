import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:8080/api",
});

apiClient.interceptors.request.use((config) => {
  if (
    config.url &&
    (config.url.includes("/auth/login") ||
      config.url.includes("/auth/register") ||
      config.url.includes("/auth/forgot-password") ||
      config.url.includes("/auth/reset-password") ||
      config.url.includes("/blog/") ||
      (config.url.includes("/trainers") && !config.url.includes("/trainers/enrolled-users")))
  ) {
    return config;
  }

  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Don't automatically clear tokens on auth errors
    // Let the components handle their own error states
    // Only clear tokens if it's a clear "invalid token" message
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      console.warn("Authentication error:", {
        status: error.response.status,
        url: error.config?.url,
        message: error.response.data?.message
      });
      
      // Only clear token if the error specifically mentions token issues
      const errorMessage = error.response.data?.message?.toLowerCase() || '';
      if (errorMessage.includes('token') && 
          (errorMessage.includes('invalid') || errorMessage.includes('expired') || errorMessage.includes('malformed'))) {
        console.warn("Clearing token due to token-specific error");
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("profileComplete");
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
