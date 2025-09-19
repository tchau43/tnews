import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import {
  authAPI,
  type ForgotPasswordRequest,
  type ResetPasswordRequest,
  type VerifyOTPRequest,
} from '@/features/auth/api/authAPI';

export const useForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [isOTPVerified, setIsOTPVerified] = useState(false);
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
    },
  });

  const verifyOTPMutation = useMutation({
    mutationFn: (data: VerifyOTPRequest) => authAPI.verifyOTP(data),
    onSuccess: () => {
      console.log('OTP verified successfully');
      setIsOTPVerified(true);
    },
    onError: (error: any) => {
      console.error('OTP verification error:', error);
      setIsOTPVerified(false);
    },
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
    },
  });

  const sendForgotPasswordEmail = async (data: ForgotPasswordRequest) => {
    console.log('Send forgot password email request:', data);

    try {
      const result = await sendForgotPasswordMutation.mutateAsync(data);
      console.log('Send email success result:', result);
      return { success: true, message: result.message };
    } catch (error: any) {
      console.error('Send email error in hook:', error);
      console.error('Send email error response:', error.response?.data);
      return { success: false, error: error.message };
    }
  };

  const verifyOTP = async (data: VerifyOTPRequest) => {
    console.log('Verify OTP request:', data);

    try {
      const result = await verifyOTPMutation.mutateAsync(data);
      console.log('Verify OTP success result:', result);
      return { success: true, message: result.message };
    } catch (error: any) {
      console.error('Verify OTP error in hook:', error);
      console.error('Verify OTP error response:', error.response?.data);
      return { success: false, error: error.message };
    }
  };

  const resetUserPassword = async (data: ResetPasswordRequest) => {
    console.log('Reset password request:', data);

    try {
      const result = await resetPasswordMutation.mutateAsync(data);
      console.log('Reset password success result:', result);
      return { success: true, message: result.message };
    } catch (error: any) {
      console.error('Reset password error in hook:', error);
      console.error('Reset password error response:', error.response?.data);
      return { success: false, error: error.message };
    }
  };

  const clearError = () => {
    sendForgotPasswordMutation.reset();
    verifyOTPMutation.reset();
    resetPasswordMutation.reset();
  };

  const clearState = () => {
    setEmail('');
    setIsEmailSent(false);
    setIsOTPVerified(false);
    setIsPasswordReset(false);
    sendForgotPasswordMutation.reset();
    verifyOTPMutation.reset();
    resetPasswordMutation.reset();
  };

  return {
    email,
    success: isEmailSent || isOTPVerified || isPasswordReset,
    isLoading:
      sendForgotPasswordMutation.isPending || 
      verifyOTPMutation.isPending ||
      resetPasswordMutation.isPending,
    error:
      sendForgotPasswordMutation.error?.message ||
      verifyOTPMutation.error?.message ||
      resetPasswordMutation.error?.message ||
      null,

    isEmailSent,
    isOTPVerified,
    isPasswordReset,
    isSendingEmail: sendForgotPasswordMutation.isPending,
    isVerifyingOTP: verifyOTPMutation.isPending,
    isResettingPassword: resetPasswordMutation.isPending,

    sendEmailError: sendForgotPasswordMutation.error,
    verifyOTPError: verifyOTPMutation.error,
    resetPasswordError: resetPasswordMutation.error,

    sendForgotPasswordEmail,
    verifyOTP,
    resetUserPassword,
    clearError,
    clearState,

    sendForgotPasswordMutation,
    verifyOTPMutation,
    resetPasswordMutation,
  };
};