// src/lib/axios.ts
import axios, { AxiosError, AxiosResponse } from 'axios';

// Base API configuration
const API_BASE_URL = 'https://strong-finch-curious.ngrok-free.app/';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Hardcoded token for development
const DEV_TOKEN =
  'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImM5NDViMzFmLTBlMGQtNGQ1Yi05N2M4LWNiZTNkY2I4YzE3NCIsImVtYWlsIjoidXNlckBleGFtcGxlLmNvbSIsInR5cCI6ImFjY2VzcyIsImlhdCI6MTc1NzU2MzYxMSwiYXVkIjoiYWNjZXNzIiwic3ViIjoiYzk0NWIzMWYtMGUwZC00ZDViLTk3YzgtY2JlM2RjYjhjMTc0In0.NQ2TDr0wPwxfQ5tYAxS1p4VDJNWRdybRZqjSMvDULqIqoLdgre3wSu2K2CMhVNTnBbJK6XiYL2thr_hniFTZ9RrvSGQTyiej-TuMck6fzrXO8h_LShRcniS2yUG-ArUDhzktnHnkH3wqUzWWmK5ieEbmh_kaKi8uxpvk0YdiYrNRpw1VHLEdmOTEuscLuWSPnvN5tC78CY_NwlojlaRqIQe6i53blQOAFRv35TTVqmlYgZ5ZRHHY6339z9e_qu9OWvyP0U3iiIqJc4PGVVQH6ziUF9H-fsZ3BUO6Z0jSawG8NsXmRi5Qq9D-4cLePl0PBDUHweaESB8uhU4MLqIMcQ';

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
