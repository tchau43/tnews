import { useState, useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  setAccessToken,
  setRefreshToken,
  getAccessToken,
  clearAllAuth,
} from '@/storage/authStorage';
import apiManager from '@/managers/APIManager';
import type { User } from '@/types/api';
import { useTranslation } from 'react-i18next';

interface LoginRequest {
  email: string;
  password: string;
}

interface RegisterRequest {
  email: string;
  password: string;
}

interface AuthData {
  accessToken: string;
  refreshToken: string;
  user: User;
}

// Register response chỉ có user data
interface RegisterResponse {
  id: string;
  email: string;
  name: string;
  phone?: string;
  createdAt: string;
  updatedAt: string;
  discordId?: string;
}

const useUserQuery = () => {
  return useQuery({
    queryKey: ['user'],
    queryFn: async (): Promise<User | null> => {
      const token = await getAccessToken();

      if (!token) {
        return null;
      }

      try {
        const response = await apiManager.get<User>('/api/auth/me');

        if (response.response?.data) {
          return response.response.data;
        }

        throw new Error('Failed to fetch user data');
      } catch (error) {
        await clearAllAuth();
        throw error;
      }
    },
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
    retry: 1,
    enabled: true,
  });
};

export const useAuth = () => {
  const router = useRouter();
  const { t } = useTranslation('auth');
  const queryClient = useQueryClient();

  const {
    data: user,
    isLoading: userLoading,
    error: userError,
    refetch: refetchUser,
  } = useUserQuery();

  const [localError, setLocalError] = useState<string | null>(null);

  const isAuthenticated = !!user;
  const isLoading = userLoading;
  const error = localError || (userError ? t('error.err') : null);

  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginRequest) => {
      const response = await apiManager.post<AuthData>(
        '/api/auth/sign-in',
        credentials,
      );

      if (!response.response?.data) {
        throw new Error(response.error?.message || t('error.loginFailed'));
      }

      return response.response.data;
    },
    onSuccess: async authData => {
      try {
        // Validate tokens
        if (!authData.accessToken || typeof authData.accessToken !== 'string') {
          throw new Error('Invalid access token received from server');
        }

        if (!authData.refreshToken || typeof authData.refreshToken !== 'string') {
          throw new Error('Invalid refresh token received from server');
        }

        await setAccessToken(authData.accessToken);
        await setRefreshToken(authData.refreshToken);

        queryClient.setQueryData(['user'], authData.user);

        setLocalError(null);

        router.replace('/(tabs)');
      } catch (error: any) {
        console.error('Login success handler error:', error);
        await clearAllAuth();
        throw error;
      }
    },
    onError: (error: any) => {
      console.error('Login mutation error:', error);
      setLocalError(error.message || t('error.loginFailed'));
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (credentials: RegisterRequest) => {
      const response = await apiManager.post<RegisterResponse>(
        '/api/auth/sign-up',
        credentials,
      );

      if (!response.response?.data) {
        throw new Error(response.error?.message || t('error.registerFailed'));
      }

      return { userData: response.response.data, credentials };
    },
    onSuccess: async ({ userData, credentials }) => {
      try {
        console.log('Registration successful, attempting auto-login:', userData);
        
        // Auto-login sau khi register thành công
        const loginResponse = await apiManager.post<AuthData>(
          '/api/auth/sign-in',
          credentials,
        );

        if (!loginResponse.response?.data) {
          throw new Error('Auto-login failed after registration');
        }

        const authData = loginResponse.response.data;

        // Validate tokens từ login response
        if (!authData.accessToken || typeof authData.accessToken !== 'string') {
          throw new Error('Invalid access token from auto-login');
        }

        if (!authData.refreshToken || typeof authData.refreshToken !== 'string') {
          throw new Error('Invalid refresh token from auto-login');
        }

        await setAccessToken(authData.accessToken);
        await setRefreshToken(authData.refreshToken);

        queryClient.setQueryData(['user'], authData.user);

        setLocalError(null);

        router.replace('/setup_account');

      } catch (error: any) {
        console.error('Auto-login after registration failed:', error);
        
        // Nếu auto-login fail, chuyển đến login manual
        setLocalError('Registration successful. Please login to continue.');
        router.replace('/(auth)/login');
      }
    },
    onError: (error: any) => {
      console.error('Register mutation error:', error);
      setLocalError(error.message || t('error.registerFailed'));
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      try {
        await apiManager.post('/api/auth/sign-out');
      } catch (error) {
        console.warn(
          'Logout API call failed, but continuing with local cleanup',
        );
      }
    },
    onSettled: async () => {
      await clearAllAuth();

      queryClient.clear();

      setLocalError(null);

      router.replace('/get-started');
    },
  });

  const login = useCallback(
    async (credentials: LoginRequest) => {
      try {
        const result = await loginMutation.mutateAsync(credentials);
        return { success: true, data: result };
      } catch (error: any) {
        return {
          success: false,
          error: error.message || t('error.loginFailed'),
        };
      }
    },
    [loginMutation, t],
  );

  const register = useCallback(
    async (credentials: RegisterRequest) => {
      try {
        const result = await registerMutation.mutateAsync(credentials);
        return { success: true, data: result };
      } catch (error: any) {
        return {
          success: false,
          error: error.message || t('error.registerFailed'),
        };
      }
    },
    [registerMutation, t],
  );

  const logout = useCallback(async () => {
    logoutMutation.mutate();
  }, [logoutMutation]);

  const clearError = useCallback(() => {
    setLocalError(null);
  }, []);

  const refreshUser = useCallback(() => {
    refetchUser();
  }, [refetchUser]);

  return {
    user,
    isLoading:
      isLoading || loginMutation.isPending || registerMutation.isPending,
    error,
    isAuthenticated,

    isLoginLoading: loginMutation.isPending,
    isRegisterLoading: registerMutation.isPending,
    isLogoutLoading: logoutMutation.isPending,

    login,
    register,
    logout,
    clearError,
    refreshUser,

    loginMutation,
    registerMutation,
    logoutMutation,
  };
};