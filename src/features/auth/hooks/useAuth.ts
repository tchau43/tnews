<<<<<<< HEAD
import {
  authAPI,
  type AuthData,
  type LoginRequest,
  type RegisterRequest,
} from '@/features/auth/api/authAPI';
import {
  clearAllAuth,
  getAccessToken,
  setAccessToken,
  setRefreshToken,
} from '@/storage/authStorage';
import type { User } from '@/types/api';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
=======
import { useState, useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  setAccessToken,
  setRefreshToken,
  getAccessToken,
  clearAllAuth,
} from '@/storage/authStorage';
import type { User } from '@/types/api';
import { useTranslation } from 'react-i18next';
import { authAPI, type LoginRequest, type RegisterRequest, type AuthData } from '@/features/auth/api/authAPI';
>>>>>>> main

const useUserQuery = () => {
  return useQuery({
    queryKey: ['user'],
    queryFn: async (): Promise<User | null> => {
      const token = await getAccessToken();

      if (!token) {
        return null;
      }

      try {
        return await authAPI.getMe();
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
    mutationFn: (credentials: LoginRequest) => authAPI.signIn(credentials),
    onSuccess: async (authData: AuthData) => {
      try {
        // Validate tokens
        if (!authData.accessToken || typeof authData.accessToken !== 'string') {
          throw new Error('Invalid access token received from server');
        }

<<<<<<< HEAD
        if (
          !authData.refreshToken ||
          typeof authData.refreshToken !== 'string'
        ) {
=======
        if (!authData.refreshToken || typeof authData.refreshToken !== 'string') {
>>>>>>> main
          throw new Error('Invalid refresh token received from server');
        }

        await setAccessToken(authData.accessToken);
        await setRefreshToken(authData.refreshToken);

        queryClient.setQueryData(['user'], authData.user);
        setLocalError(null);
        router.dismissAll();
        router.replace('/(tabs)');
      } catch (error: any) {
        console.error('Login success handler error:', error);
        await clearAllAuth();
        throw error;
      }
    },
    onError: (error: any) => {
      console.error('Login mutation error:', error);
      setLocalError(error.message);
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (credentials: RegisterRequest) => {
      const userData = await authAPI.signUp(credentials);
      return { userData, credentials };
    },
    onSuccess: async ({ userData, credentials }) => {
      try {
<<<<<<< HEAD
        console.log(
          'Registration successful, attempting auto-login:',
          userData,
        );

=======
        console.log('Registration successful, attempting auto-login:', userData);
        
>>>>>>> main
        // Auto-login sau khi register thành công
        const authData = await authAPI.signIn(credentials);

        // Validate tokens từ login response
        if (!authData.accessToken || typeof authData.accessToken !== 'string') {
          throw new Error('Invalid access token from auto-login');
        }

<<<<<<< HEAD
        if (
          !authData.refreshToken ||
          typeof authData.refreshToken !== 'string'
        ) {
=======
        if (!authData.refreshToken || typeof authData.refreshToken !== 'string') {
>>>>>>> main
          throw new Error('Invalid refresh token from auto-login');
        }

        await setAccessToken(authData.accessToken);
        await setRefreshToken(authData.refreshToken);

        queryClient.setQueryData(['user'], authData.user);
        setLocalError(null);
        router.replace('/setup_account');
<<<<<<< HEAD
      } catch (error: any) {
        console.error('Auto-login after registration failed:', error);

=======

      } catch (error: any) {
        console.error('Auto-login after registration failed:', error);
        
>>>>>>> main
        // Nếu auto-login fail, chuyển đến login manual
        setLocalError('Registration successful. Please login to continue.');
        router.replace('/(auth)/login');
      }
    },
    onError: (error: any) => {
      console.error('Register mutation error:', error);
      setLocalError(error.message);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: () => authAPI.signOut(),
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
          error: error.message,
        };
      }
    },
    [loginMutation],
  );

  const register = useCallback(
    async (credentials: RegisterRequest) => {
      try {
        const result = await registerMutation.mutateAsync(credentials);
        return { success: true, data: result };
      } catch (error: any) {
        return {
          success: false,
          error: error.message,
        };
      }
    },
    [registerMutation],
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
<<<<<<< HEAD
    isLoading:
      isLoading || loginMutation.isPending || registerMutation.isPending,
=======
    isLoading: isLoading || loginMutation.isPending || registerMutation.isPending,
>>>>>>> main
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
<<<<<<< HEAD
};
=======
};
>>>>>>> main
