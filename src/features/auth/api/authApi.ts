import axios from 'axios';
import { storage } from '@/lib/storage';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface User {
  id: string;
  createdAt: string;
  updatedAt: string;
  discordId: string | null;
  email: string;
  name: string;
  phone: string | null;
}

export interface AuthResponse {
  data: {
    accessToken: string;
    refreshToken: string;
    user: User;
    tokenExpires: number;
  };
  statusCode: number;
  message: string;
  timestamp: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  otp: string;
  newPassword: string;
}

export interface ForgotPasswordResponse {
  statusCode: number;
  message: string;
  timestamp: string;
}

const authApi = axios.create({
  baseURL: 'https://strong-finch-curious.ngrok-free.app',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

authApi.interceptors.request.use(
  async config => {
    const token = storage.getString('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

authApi.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = storage.getString('refresh_token');
        if (refreshToken) {
          const response = await refreshAccessToken(refreshToken);
          storage.set('access_token', response.data.accessToken);

          originalRequest.headers.Authorization = `Bearer ${response.data.accessToken}`;
          return authApi(originalRequest);
        }
      } catch (refreshError) {
        storage.delete('access_token');
        storage.delete('refresh_token');
        storage.delete('user_data');
        storage.delete('token_expires');
      }
    }

    return Promise.reject(error);
  },
);

export interface RegisterRequest {
  email: string;
  password: string;
}

export const signIn = async (data: LoginRequest): Promise<AuthResponse> => {
  const response = await authApi.post<AuthResponse>('/api/auth/sign-in', data);
  return response.data;
};

export const signUp = async (data: RegisterRequest): Promise<AuthResponse> => {
  const response = await authApi.post<AuthResponse>('/api/auth/sign-up', data);
  return response.data;
};

export const forgotPassword = async (
  data: ForgotPasswordRequest,
): Promise<ForgotPasswordResponse> => {
  const response = await authApi.post<ForgotPasswordResponse>(
    '/api/auth/forgot-password',
    data,
  );
  return response.data;
};

export const resetPassword = async (
  data: ResetPasswordRequest,
): Promise<ForgotPasswordResponse> => {
  const response = await authApi.post<ForgotPasswordResponse>(
    '/api/auth/reset-password',
    data,
  );
  return response.data;
};

export const refreshAccessToken = async (refreshToken: string) => {
  const response = await authApi.post('/api/auth/refresh', {
    refreshToken,
  });
  return response.data;
};

export const signOut = async (): Promise<void> => {
  await authApi.post('/api/auth/sign-out');
};

export default authApi;
