// src/lib/axios.ts
import axios, { AxiosError, AxiosResponse } from 'axios';

// Base API configuration
const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Hardcoded token for development
const DEV_TOKEN = process.env.EXPO_PUBLIC_DEV_TOKEN;

// Request interceptor để thêm auth token
apiClient.interceptors.request.use(
  config => {
    // Thêm token hardcoded cho development
    config.headers.Authorization = `Bearer ${DEV_TOKEN}`;
    return config;
  },
  error => Promise.reject(error),
);

// Response interceptor để xử lý lỗi chung
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    // Xử lý lỗi chung ở đây
    console.error('API Error:', error);
    return Promise.reject(error);
  },
);

export default apiClient;
