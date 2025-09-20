import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { Linking } from 'react-native';
import { useTranslation } from 'react-i18next';
import { setAccessToken, setRefreshToken } from '@/storage/authStorage';
import { authAPI } from '@/features/auth/api/authAPI';

export const useDiscordAuth = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { t } = useTranslation('auth');

  const getDiscordAuthUrlMutation = useMutation({
    mutationFn: () =>
      authAPI.getDiscordAuthUrl({
        platform: 'mobile',
        redirectUri: 'teasernews://oauth-callback',
      }),
    onSuccess: async (authUrl: string) => {
      try {
        const canOpen = await Linking.canOpenURL(authUrl);

        if (canOpen) {
          await Linking.openURL(authUrl);
        } else {
          throw new Error(t('error.cantOpenDiscord'));
        }
      } catch (linkingError) {
        console.error('Discord URL opening error:', linkingError);
        throw linkingError;
      }
    },
    onError: error => {
      console.error('Discord auth URL mutation error:', error);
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

      const user = await authAPI.getMe();

      return {
        accessToken,
        refreshToken,
        user,
      };
    },
    onSuccess: async authData => {
      queryClient.setQueryData(['user'], authData.user);
      await queryClient.invalidateQueries({ queryKey: ['user'] });
      router.replace('/(tabs)');
    },
    onError: error => {
      console.error('Discord callback processing error:', error);

      setTimeout(() => {
        router.replace('/(auth)/login');
      }, 100);
    },
  });

  const loginWithDiscord = async () => {
    try {
      await getDiscordAuthUrlMutation.mutateAsync();
    } catch (error) {
      console.error('Discord login error:', error);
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
      console.error('Discord callback processing failed:', error);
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
