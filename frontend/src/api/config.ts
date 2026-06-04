import axios, { type AxiosError, type AxiosInstance, type AxiosRequestConfig, type AxiosRequestHeaders } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000';

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      } as AxiosRequestHeaders;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Optional: zentrale Fehlerbehandlung
    if (error.response?.status === 401) {
      console.warn('Unauthorized request, please login again.');
    }
    return Promise.reject(error);
  },
);

export async function get<T>(url: string, config?: AxiosRequestConfig) {
  return api.get<T>(url, config).then((response) => response.data);
}

export async function post<T>(url: string, data?: unknown, config?: AxiosRequestConfig) {
  return api.post<T>(url, data, config).then((response) => response.data);
}

export async function put<T>(url: string, data?: unknown, config?: AxiosRequestConfig) {
  return api.put<T>(url, data, config).then((response) => response.data);
}

export async function del<T>(url: string, config?: AxiosRequestConfig) {
  return api.delete<T>(url, config).then((response) => response.data);
}

export default api;
