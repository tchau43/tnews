import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import apiManager from '@/managers/APIManager';

interface ForgotPasswordRequest {
  email: string;
}

interface ResetPasswordRequest {
  email: string;
  otp: string;
  newPassword: string;
}

interface APIResponse {
  data?: any;
  message?: string;
  statusCode?: number;
}

export const useForgotPassword = () => {
  const { t } = useTranslation('auth');
  
  const [email, setEmail] = useState('');
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [isPasswordReset, setIsPasswordReset] = useState(false);

  const sendForgotPasswordMutation = useMutation({
    mutationFn: async (data: ForgotPasswordRequest) => {
      const response = await apiManager.post<APIResponse>('/api/auth/forgot-password', data);
      
      if (!response?.response) {
        throw new Error(response.error?.message || t('error.failedToSendEmail'));
      }
      
      return response.response;
    },
    onSuccess: (response, variables) => {
      console.log('Forgot password email sent successfully');
      setEmail(variables.email);
      setIsEmailSent(true);
    },
    onError: (error: any) => {
      console.error('Forgot password error:', error);
      setIsEmailSent(false);
    }
  });

  const resetPasswordMutation = useMutation({
    mutationFn: async (data: ResetPasswordRequest) => {
      const response = await apiManager.post<APIResponse>('/api/auth/reset-password', {
        email: data.email,
        otp: data.otp,
        newPassword: data.newPassword,
      });
      
      if (!response?.response) {
        throw new Error(response.error?.message || t('error.resetPasswordFailed'));
      }
      
      return response.response;
    },
    onSuccess: () => {
      console.log('Password reset successfully');
      setIsPasswordReset(true);
    },
    onError: (error: any) => {
      console.error('Reset password error:', error);
      setIsPasswordReset(false);
    }
  });

  const sendForgotPasswordEmail = async (data: ForgotPasswordRequest) => {
    try {
      const result = await sendForgotPasswordMutation.mutateAsync(data);
      return { success: true, message: result.message };
    } catch (error: any) {
      let errorMessage = t('error.failedToSendEmail');

      if (error.response?.status === 404) {
        errorMessage = t('error.emailNotFound');
      } else if (error.response?.status === 429) {
        errorMessage = t('error.tryAgain');
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      return { success: false, error: errorMessage };
    }
  };

  const resetUserPassword = async (data: ResetPasswordRequest) => {
    try {
      await resetPasswordMutation.mutateAsync(data);
      return { success: true };
    } catch (error: any) {
      let errorMessage = t('error.resetPasswordFailed');
      
      if (error.response?.status === 422) {
        const serverMessage = error.response?.data?.message || '';
        
        if (serverMessage.toLowerCase().includes('otp') || 
            serverMessage.toLowerCase().includes('token') ||
            serverMessage.toLowerCase().includes('code') ||
            serverMessage.toLowerCase().includes('invalid') ||
            serverMessage.toLowerCase().includes('expired')) {
          errorMessage = t('error.otpInvalid');
        } else if (serverMessage.toLowerCase().includes('password')) {
          errorMessage = t('error.passwordTooWeak');
        } else {
          errorMessage = serverMessage || errorMessage;
        }
      } else if (error.response?.status === 404) {
        errorMessage = t('error.emailNotFound');
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      return { success: false, error: errorMessage };
    }
  };

  const clearError = () => {
    sendForgotPasswordMutation.reset();
    resetPasswordMutation.reset();
  };

  const clearState = () => {
    setEmail('');
    setIsEmailSent(false);
    setIsPasswordReset(false);
    sendForgotPasswordMutation.reset();
    resetPasswordMutation.reset();
  };

  return {
    email,
    success: isEmailSent || isPasswordReset,
    isLoading: sendForgotPasswordMutation.isPending || resetPasswordMutation.isPending,
    error: sendForgotPasswordMutation.error?.message || resetPasswordMutation.error?.message || null,
    
    isEmailSent,
    isPasswordReset,
    isSendingEmail: sendForgotPasswordMutation.isPending,
    isResettingPassword: resetPasswordMutation.isPending,
    
    sendEmailError: sendForgotPasswordMutation.error,
    resetPasswordError: resetPasswordMutation.error,
    
    sendForgotPasswordEmail,
    resetUserPassword,
    clearError,
    clearState,
    
    sendForgotPasswordMutation,
    resetPasswordMutation,
  };
};