import axios from 'axios';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;
const EXPO_PUBLIC_DEV_TOKEN = process.env.EXPO_PUBLIC_DEV_TOKEN;

const baseConfig = {
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(EXPO_PUBLIC_DEV_TOKEN && {
      Authorization: `Bearer ${EXPO_PUBLIC_DEV_TOKEN}`,
    }),
  },
};

// ✅ Export default để khớp với import trong các file khác
export default axios.create({
  baseURL: `${API_BASE_URL}`,
  ...baseConfig,
});

// ✅ Hoặc export named để khớp với tên đang dùng
export const apiClient = axios.create({
  baseURL: `${API_BASE_URL}`,
  ...baseConfig,
});
