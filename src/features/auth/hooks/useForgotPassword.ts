import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { authAPI, type ForgotPasswordRequest, type ResetPasswordRequest } from '@/features/auth/api/authAPI';

export const useForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [isPasswordReset, setIsPasswordReset] = useState(false);

  const sendForgotPasswordMutation = useMutation({
    mutationFn: (data: ForgotPasswordRequest) => authAPI.forgotPassword(data),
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
    mutationFn: (data: ResetPasswordRequest) => authAPI.resetPassword(data),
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
      return { success: false, error: error.message };
    }
  };

  const resetUserPassword = async (data: ResetPasswordRequest) => {
    try {
      await resetPasswordMutation.mutateAsync(data);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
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