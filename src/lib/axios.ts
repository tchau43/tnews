import { getAccessToken } from '@/storage/authStorage';
import axios from 'axios';

const API_BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

const instance = axios.create({
  baseURL: `${API_BASE_URL}`,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Gắn token vào mỗi request
instance.interceptors.request.use(async config => {
  const token = await getAccessToken();
  if (token) {
    // đảm bảo headers tồn tại
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  } else if (config.headers?.Authorization) {
    delete config.headers.Authorization;
  }
  return config;
});

export default instance;

// export const apiClient = axios.create({
//   baseURL: `${API_BASE_URL}`,
//   ...baseConfig,
// });
