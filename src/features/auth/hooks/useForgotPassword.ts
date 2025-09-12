import { useState } from 'react';
import { Alert } from 'react-native';
import { forgotPassword, resetPassword } from '../api/authApi';
import type { ForgotPasswordRequest } from '../api/authApi';

interface ForgotPasswordState {
  isLoading: boolean;
  error: string | null;
  email: string;
  success: boolean;
}

export const useForgotPassword = () => {
  const [state, setState] = useState<ForgotPasswordState>({
    isLoading: false,
    error: null,
    email: '',
    success: false,
  });

  const sendForgotPasswordEmail = async (data: ForgotPasswordRequest) => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));

      const response = await forgotPassword(data);

      if (response.statusCode === 200 || response.statusCode === 0) {
        setState(prev => ({
          ...prev,
          isLoading: false,
          email: data.email,
          success: true,
        }));
        return { success: true };
      } else {
        throw new Error(response.message);
      }
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || error.message;

      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
        success: false,
      }));

      Alert.alert('Lỗi', errorMessage);

      return { success: false, error: errorMessage };
    }
  };


  const resetUserPassword = async (otp: string, newPassword: string) => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));

      const response = await resetPassword({
        email: state.email,
        otp,
        newPassword,
      });

      if (response.statusCode === 200 || response.statusCode === 0) {
        setState(prev => ({ ...prev, isLoading: false, success: true }));
        return { success: true };
      } else {
        throw new Error(response.message);
      }
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || error.message;

      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
        success: false,
      }));
      return { success: false, error: errorMessage };
    }
  };

  const clearError = () => {
    setState(prev => ({ ...prev, error: null }));
  };

  const clearState = () => {
    setState({
      isLoading: false,
      error: null,
      email: '',
      success: false,
    });
  };

  return {
    ...state,
    sendForgotPasswordEmail,
    resetUserPassword,
    clearError,
    clearState,
  };
};
