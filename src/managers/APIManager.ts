import axios, { type AxiosError, type AxiosResponse } from 'axios';
import type { APIGenericResponse, APIGenericResponseData } from '@/types/api';
import {
  getAccessToken,
  getRefreshToken,
  setAccessToken,
  clearAllAuth,
  getAuthHeader,
} from '@/storage/authStorage';

interface RefreshTokenResponse {
  accessToken: string;
  refreshToken?: string;
}

type OnUnauthorized = () => void;

class APIManager {
  private baseUrl: string;
  private onUnauthorized?: OnUnauthorized;
  private isRefreshing = false;
  private refreshPromise: Promise<string | null> | null = null;
  private readonly DEFAULT_TIMEOUT = 15000;

  constructor(baseUrl: string, onUnauthorized?: OnUnauthorized) {
    this.baseUrl = baseUrl;
    this.onUnauthorized = onUnauthorized;
  }

  async isAuthenticated(): Promise<boolean> {
    return !!(await getAccessToken());
  }

  async signOut() {
    await clearAllAuth();
    this.onUnauthorized?.();
  }

  private async refreshAccessToken(): Promise<string | null> {
    if (this.isRefreshing && this.refreshPromise) return this.refreshPromise;
    this.isRefreshing = true;
    this.refreshPromise = this._performRefresh();

    try {
      const newToken = await this.refreshPromise;
      return newToken;
    } finally {
      this.isRefreshing = false;
      this.refreshPromise = null;
    }
  }

  private async _performRefresh(): Promise<string | null> {
    const refreshToken = await getRefreshToken();
    if (!refreshToken) return null;

    try {
      const res: AxiosResponse<APIGenericResponseData<RefreshTokenResponse>> =
        await axios.post(
          `${this.baseUrl}/auth/refresh-token`,
          { refreshToken },
          {
            headers: { 'Content-Type': 'application/json' },
            timeout: this.DEFAULT_TIMEOUT,
          },
        );

      if (
        res.status >= 200 &&
        res.status < 300 &&
        res.data?.data?.accessToken
      ) {
        const { accessToken } = res.data.data;
        await setAccessToken(accessToken); 
        return accessToken;
      }
      return null;
    } catch (e) {
      console.error('Token refresh failed:', e);
      return null;
    }
  }

  private async getHeaders(): Promise<Record<string, string>> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    const authHeader = await getAuthHeader(); 
    if (authHeader.Authorization) {
      headers.Authorization = authHeader.Authorization;
    }
    return headers;
  }

  get = <T>(path: string, params?: Record<string, any>) =>
    this.request<T>('GET', path, undefined, params);

  post = <T>(path: string, data?: any) => this.request<T>('POST', path, data);

  put = <T>(path: string, data?: any) => this.request<T>('PUT', path, data);

  patch = <T>(path: string, data?: any) => this.request<T>('PATCH', path, data);

  delete = <T>(path: string) => this.request<T>('DELETE', path);

  private async request<T>(
    method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
    path: string,
    data?: any,
    params?: Record<string, any>,
    isRetry = false,
  ): Promise<APIGenericResponse<T>> {
    const url = path.startsWith('http') ? path : `${this.baseUrl}${path}`;

    try {
      const res: AxiosResponse<APIGenericResponseData<T>> = await axios({
        method,
        url,
        headers: await this.getHeaders(), 
        data,
        params,
        timeout: this.DEFAULT_TIMEOUT,
      });

      if (res.status >= 200 && res.status < 300) {
        return { response: res.data };
      }

      return {
        error: {
          status: res.status,
          message:
            typeof res.data === 'object'
              ? res.data?.message || 'API request failed'
              : (res.data as any) || 'API request failed',
          data: res.data,
        },
      };
    } catch (err) {
      const axiosErr = err as AxiosError<APIGenericResponseData<any>>;

      if (axiosErr.response?.status === 401 && !isRetry) {
        const newToken = await this.refreshAccessToken();
        if (newToken) {
          return this.request<T>(method, path, data, params, true);
        }
        await this.signOut();
        return {
          error: {
            status: 401,
            message: 'Authentication failed',
            data: null,
          },
        };
      }

      return {
        error: {
          status: axiosErr.response?.status || 0,
          message:
            axiosErr.response?.data?.message ||
            axiosErr.message ||
            'Network error',
          data: axiosErr.response?.data || null,
        },
      };
    }
  }
}

const apiManager = new APIManager(
  process.env.EXPO_PUBLIC_BASE_URL || '',
  () => {
    console.log('User unauthorized, cleared auth data');
  },
);

export default apiManager;
