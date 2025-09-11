import axios from 'axios';
import type { AxiosError, AxiosResponse } from 'axios';
import type { APIGenericResponse, APIGenericResponseData } from '@/types/api';
import {
  getAccessToken,
  getRefreshToken,
  setAccessToken,
  clearAllAuth,
  getAuthHeader,
} from '@/lib/authStorage';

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

  constructor(baseUrl: string, onUnauthorized?: OnUnauthorized) {
    this.baseUrl = baseUrl;
    this.onUnauthorized = onUnauthorized;
  }

  isAuthenticated(): boolean {
    return !!getAccessToken();
  }

  signOut() {
    clearAllAuth();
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
    const refreshToken = getRefreshToken();
    if (!refreshToken) return null;

    try {
      const res: AxiosResponse<APIGenericResponseData<RefreshTokenResponse>> =
        await axios.post(
          `${this.baseUrl}/auth/refresh-token`,
          { refreshToken },
          { headers: { 'Content-Type': 'application/json' }, timeout: 10000 },
        );

      if (res.data?.success && res.data.data?.accessToken) {
        const { accessToken } = res.data.data;
        setAccessToken(accessToken);
        return accessToken;
      }
      return null;
    } catch (e) {
      console.error('Token refresh failed:', e);
      return null;
    }
  }

  private getHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    const authHeader = getAuthHeader();
    if (authHeader.Authorization)
      headers.Authorization = authHeader.Authorization;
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
        headers: this.getHeaders(),
        data,
        params,
        timeout: 15000,
      });
      if (res.data?.success) {
        return { response: res.data };
      }
      return {
        error: {
          status: res.status,
          message: res.data?.message ?? 'API request failed',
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
        this.signOut();
      }

      return {
        error: {
          status: axiosErr.response?.status,
          message:
            axiosErr.response?.data?.message ||
            axiosErr.message ||
            'Network error',
          data: axiosErr.response?.data,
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

export function unwrap<T>(g: APIGenericResponse<T>): APIGenericResponseData<T> {
  if (g.response) return g.response;
  const e = g.error ?? { message: 'Unknown error' };
  const err = new Error(e.message) as Error & { status?: number; data?: any };
  if (e.status) (err as any).status = e.status;
  if (e.data) (err as any).data = e.data;
  throw err;
}
