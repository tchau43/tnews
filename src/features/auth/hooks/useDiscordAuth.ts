import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { Linking } from 'react-native';
import { useTranslation } from 'react-i18next';
import apiManager from '@/managers/APIManager';
import { setAccessToken, setRefreshToken } from '@/storage/authStorage';

interface DiscordAuthUrlResponse {
  authUrl: string;
}
export const useDiscordAuth = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { t } = useTranslation('auth');

  const getDiscordAuthUrlMutation = useMutation({
    mutationFn: async () => {
      const response = await apiManager.get<DiscordAuthUrlResponse>(
        '/api/auth/discord',
        {
          params: {
            platform: 'mobile',
            redirectUri: 'teasernews://oauth-callback',
          },
        },
      );

      const authUrl = response.response?.data?.authUrl;

      if (!authUrl) {
        return 'https://strong-finch-curious.ngrok-free.app/api/auth/discord?platform=mobile&redirectUri=teasernews://oauth-callback';
      }

      return authUrl;
    },
    onSuccess: async authUrl => {
      try {
        const canOpen = await Linking.canOpenURL(authUrl);

        if (canOpen) {
          await Linking.openURL(authUrl);
        } else {
          throw new Error(t('error.cantOpenDiscord'));
        }
      } catch (linkingError) {
        console.error(t('error.cantOpenDiscord'), linkingError);
        throw linkingError;
      }
    },
    onError: error => {
      console.error(error);
    },
  });

  const processDiscordCallbackMutation = useMutation({
    mutationFn: async ({
      accessToken,
      refreshToken,
    }: {
      accessToken: string;
      refreshToken: string;
    }) => {
      await setAccessToken(accessToken);
      await setRefreshToken(refreshToken);

      const userResponse = await apiManager.get('/api/auth/me');

      if (!userResponse.response?.data) {
        throw new Error('Failed to fetch user info');
      }

      return {
        accessToken,
        refreshToken,
        user: userResponse.response.data,
      };
    },
    onSuccess: async authData => {
      queryClient.setQueryData(['user'], authData.user);

      await new Promise(resolve => setTimeout(resolve, 100));

      await queryClient.invalidateQueries({ queryKey: ['user'] });

      await new Promise(resolve => setTimeout(resolve, 200));
    },
    onError: error => {
      console.error(error);

      setTimeout(() => {
        router.replace('/(auth)/login');
      }, 100);
    },
  });

  const loginWithDiscord = async () => {
    try {
      await getDiscordAuthUrlMutation.mutateAsync();
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const processDiscordCallback = async (tokens: {
    accessToken: string;
    refreshToken: string;
  }) => {
    try {
      await processDiscordCallbackMutation.mutateAsync(tokens);
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const resetLoading = () => {
    getDiscordAuthUrlMutation.reset();
    processDiscordCallbackMutation.reset();
  };

  return {
    loginWithDiscord,
    processDiscordCallback,
    resetLoading,

    isLoading:
      getDiscordAuthUrlMutation.isPending ||
      processDiscordCallbackMutation.isPending,
    isUrlLoading: getDiscordAuthUrlMutation.isPending,
    isCallbackLoading: processDiscordCallbackMutation.isPending,

    error:
      getDiscordAuthUrlMutation.error || processDiscordCallbackMutation.error,
    urlError: getDiscordAuthUrlMutation.error,
    callbackError: processDiscordCallbackMutation.error,

    isUrlSuccess: getDiscordAuthUrlMutation.isSuccess,
    isCallbackSuccess: processDiscordCallbackMutation.isSuccess,

    getDiscordAuthUrlMutation,
    processDiscordCallbackMutation,
  };
};
