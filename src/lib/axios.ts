import axios from 'axios';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

const baseConfig = {
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
};

export const axiosInstance = axios.create({
  baseURL: `${API_BASE_URL}`,
  ...baseConfig,
});
