import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor → attach token
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  async (error) => {
    if (!error.response) {
    
      return Promise.reject({ message: "Network error. Please try again later." });
    }

    const { status } = error.response;

    if (status === 401) {
 
      localStorage.removeItem("token");
   
      if (typeof window !== "undefined") {
        window.location.href = "/auth/login";
      }
    }

    if (status === 403) {
      return Promise.reject({ message: "You do not have permission to perform this action." });
    }

    if (status >= 500) {
      return Promise.reject({ message: "Server error. Please try again later." });
    }

 
    return Promise.reject(error.response.data || { message: "An error occurred." });
  }
);
