import apiManager from '@/managers/APIManager';
import type { User } from '@/types/api';
import i18n from '@/i18n/config'; // Import i18n instance từ config

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface VerifyOTPRequest {
  email: string;
  otp: string;
}

export interface ResetPasswordRequest {
  email: string;
  otp: string;
  newPassword: string;
}

export interface AuthData {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface RegisterResponse {
  id: string;
  email: string;
  name: string;
  phone?: string;
  createdAt: string;
  updatedAt: string;
  discordId?: string;
}

export interface APIResponse<T = any> {
  data?: T;
  message?: string;
  statusCode?: number;
}

export interface DiscordAuthUrlResponse {
  authUrl: string;
}

// Helper function để translate error messages với namespace
const getTranslatedError = (key: string, fallback?: string) => {
  return i18n.t(key, { ns: 'auth', defaultValue: fallback || key });
};

export const authAPI = {
  // Authentication
  signIn: async (credentials: LoginRequest): Promise<AuthData> => {
    try {
      const response = await apiManager.post<AuthData>(
        '/api/auth/sign-in',
        credentials,
      );

      if (!response.response?.data) {
        throw new Error(getTranslatedError('error.loginFailed'));
      }

      return response.response.data;
    } catch (error: any) {
      let errorMessage = getTranslatedError('error.loginFailed');

      if (error.response?.status === 401 || error.response?.status === 400) {
        errorMessage = getTranslatedError('error.emailOrPasswordError');
      } else if (error.response?.status === 404) {
        errorMessage = getTranslatedError('error.emailNotFound');
      } else if (error.response?.status === 429) {
        errorMessage = getTranslatedError('error.tryAgain');
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message && !error.message.includes('Network')) {
        errorMessage = error.message;
      }

      throw new Error(errorMessage);
    }
  },

  signUp: async (credentials: RegisterRequest): Promise<RegisterResponse> => {
    try {
      const response = await apiManager.post<RegisterResponse>(
        '/api/auth/sign-up',
        credentials,
      );

      if (!response.response?.data) {
        throw new Error(getTranslatedError('error.registerFailed'));
      }

      return response.response.data;
    } catch (error: any) {
      let errorMessage = getTranslatedError('error.registerFailed');

      if (error.response?.status === 409 || error.response?.status === 400) {
        const serverMessage = error.response?.data?.message || '';

        if (
          serverMessage.toLowerCase().includes('email') &&
          (serverMessage.toLowerCase().includes('already') ||
            serverMessage.toLowerCase().includes('exists') ||
            serverMessage.toLowerCase().includes('taken') ||
            serverMessage.toLowerCase().includes('đã tồn tại') ||
            serverMessage.toLowerCase().includes('duplicate'))
        ) {
          errorMessage = getTranslatedError('error.emailInUse');
        } else if (serverMessage.toLowerCase().includes('email')) {
          errorMessage = getTranslatedError('error.emailError');
        } else if (serverMessage.toLowerCase().includes('password')) {
          errorMessage = getTranslatedError('error.passwordTooWeak');
        } else if (serverMessage) {
          errorMessage = serverMessage;
        }
      } else if (error.response?.status === 422) {
        const serverMessage = error.response?.data?.message || '';

        if (serverMessage.toLowerCase().includes('email')) {
          if (
            serverMessage.toLowerCase().includes('format') ||
            serverMessage.toLowerCase().includes('invalid')
          ) {
            errorMessage = getTranslatedError('error.emailError');
          } else if (
            serverMessage.toLowerCase().includes('exists') ||
            serverMessage.toLowerCase().includes('taken')
          ) {
            errorMessage = getTranslatedError('error.emailInUse');
          }
        } else {
          errorMessage =
            serverMessage || getTranslatedError('error.invalidData');
        }
      } else if (error.response?.status === 429) {
        errorMessage = getTranslatedError('error.tryAgain');
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message && !error.message.includes('Network')) {
        errorMessage = error.message;
      }

      throw new Error(errorMessage);
    }
  },

  signOut: async (): Promise<void> => {
    try {
      await apiManager.post('/api/auth/sign-out');
    } catch (error) {
      console.warn('Logout API call failed, but continuing with local cleanup');
    }
  },

  getMe: async (): Promise<User> => {
    try {
      const response = await apiManager.get<User>('/api/auth/me');

      if (!response.response?.data) {
        throw new Error(
          getTranslatedError('error.err', 'Failed to fetch user data'),
        );
      }

      return response.response.data;
    } catch (error: any) {
      throw new Error(
        getTranslatedError('error.err', 'Failed to fetch user data'),
      );
    }
  },

  forgotPassword: async (data: ForgotPasswordRequest): Promise<APIResponse> => {
    try {
      const response = await apiManager.post<APIResponse>(
        '/api/auth/forgot-password',
        {
          email: data.email,
        },
      );
      if (!response?.response) {
        throw new Error(getTranslatedError('error.failedToSendEmail'));
      }

      return response.response;
    } catch (error: any) {
      console.error('API forgotPassword error:', error);
      console.error('API forgotPassword error response:', error.response?.data);
      const message =
        error.response?.data?.message ||
        getTranslatedError('error.failedToSendEmail');
      throw new Error(message);
    }
  },

  verifyOTP: async (data: VerifyOTPRequest): Promise<APIResponse> => {
    console.log('API verifyOTP request:', data);

    try {
      const response = await apiManager.post<APIResponse>(
        '/api/auth/verify-otp',
        {
          email: data.email,
          otp: data.otp,
        },
      );

      console.log('API verifyOTP response:', response);
      console.log('API verifyOTP response data:', response.response);

      if (!response?.response) {
        throw new Error(
          getTranslatedError('error.otpInvalid', 'Invalid OTP code'),
        );
      }

      return response.response;
    } catch (error: any) {
      console.error('API verifyOTP error:', error);
      console.error('API verifyOTP error response:', error.response?.data);
      const message =
        error.response?.data?.message ||
        getTranslatedError('error.otpInvalid', 'Invalid OTP code');
      throw new Error(message);
    }
  },

  resetPassword: async (data: ResetPasswordRequest): Promise<APIResponse> => {
    console.log('API resetPassword request:', data);

    try {
      const response = await apiManager.post<APIResponse>(
        '/api/auth/reset-password',
        {
          email: data.email,
          otp: data.otp,
          newPassword: data.newPassword,
        },
      );

      console.log('API resetPassword response:', response);
      console.log('API resetPassword response data:', response.response);

      if (!response?.response) {
        throw new Error(
          getTranslatedError(
            'error.resetPasswordFailed',
            'Failed to reset password',
          ),
        );
      }

      return response.response;
    } catch (error: any) {
      console.error('API resetPassword error:', error);
      console.error('API resetPassword error response:', error.response?.data);
      const message =
        error.response?.data?.message ||
        getTranslatedError(
          'error.resetPasswordFailed',
          'Failed to reset password',
        );
      throw new Error(message);
    }
  },

  // Discord Authentication
  getDiscordAuthUrl: async (params?: {
    platform?: string;
    redirectUri?: string;
  }): Promise<string> => {
    try {
      const platform = params?.platform || 'mobile';
      const redirectUri = params?.redirectUri || 'teasernews://oauth-callback';

      const discordAuthUrl = `https://strong-finch-curious.ngrok-free.app/api/auth/discord?platform=${platform}&redirectUri=${encodeURIComponent(redirectUri)}`;

      return discordAuthUrl;
    } catch (error: any) {
      console.error('API getDiscordAuthUrl error:', error);
      throw new Error(getTranslatedError('error.discordLoginFailed'));
    }
  },
};
