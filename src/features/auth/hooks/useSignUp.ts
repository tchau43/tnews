// feature/auth/hooks/useSignUp.ts
import { useState } from 'react';
import { useRouter } from 'expo-router';
import type { AuthResponse, RegisterRequest } from '../api/authApi';
import { signUp } from '../api/authApi';
import { useTranslation } from 'react-i18next';
import { storage } from '@/lib/storage';

interface SignUpState {
  isLoading: boolean;
  error: string | null;
  success: boolean;
}

export const useSignUp = () => {
  const [signUpState, setSignUpState] = useState<SignUpState>({
    isLoading: false,
    error: null,
    success: false,
  });
  
  const router = useRouter();
  const { t } = useTranslation('auth');
  // Hàm đăng ký
  const register = async (credentials: RegisterRequest) => {
    try {
      setSignUpState(prev => ({ ...prev, isLoading: true, error: null, success: false }));
      
      const response: AuthResponse = await signUp(credentials);
      
      if (response.statusCode === 200 || response.statusCode === 0 || response.statusCode === 201) {
        // ← SỬA: DÙNG MMKV THAY VÌ AsyncStorage
        storage.set('access_token', response.data.accessToken);
        storage.set('refresh_token', response.data.refreshToken);
        storage.set('user_data', JSON.stringify(response.data.user));
        storage.set('token_expires', response.data.tokenExpires.toString());
        
        // Cập nhật state
        setSignUpState({
          isLoading: false,
          error: null,
          success: true,
        });
        
        router.replace('/setup_account');
        
        return { success: true, data: response.data };
      } else {
        throw new Error(response.message);
      }
    } catch (error: any) {
      let errorMessage = t('error.err');
      
      if (error.response?.status === 409) {
        errorMessage = t('error.emailInUse');
      } else if (error.response?.status === 400) {
        errorMessage = error.response.data?.message;
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setSignUpState({
        isLoading: false,
        error: errorMessage,
        success: false,
      });
      
      return { success: false, error: errorMessage };
    }
  };

  // Clear error
  const clearError = () => {
    setSignUpState(prev => ({ ...prev, error: null }));
  };

  // Reset state
  const resetState = () => {
    setSignUpState({
      isLoading: false,
      error: null,
      success: false,
    });
  };

  return {
    // State
    ...signUpState,
    isPending: signUpState.isLoading,
    
    // Actions
    mutate: register, 
    register,
    clearError,
    resetState,
  };
};