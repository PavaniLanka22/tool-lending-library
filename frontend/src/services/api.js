import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000/api",

  headers: {
    "Content-Type": "application/json",
  },

  // Prevent requests from hanging indefinitely
  // on slow or unstable connections.
  timeout: 15000,
});

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (!error.response) {
      error.isNetworkError = true;

      error.userMessage =
        "Unable to connect to the server. Please check your internet connection and try again.";
    }

    return Promise.reject(error);
  }
);

export default api;