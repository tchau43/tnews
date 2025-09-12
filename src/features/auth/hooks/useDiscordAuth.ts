import { useState } from 'react';
import { Alert, Linking } from 'react-native';
import { storage } from '@/lib/storage';
import { useTranslation } from 'react-i18next';

export const useDiscordAuth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { t } = useTranslation('auth');

  const loginWithDiscord = async () => {
    try {
      setIsLoading(true);
      
      const discordAuthUrl = 'https://strong-finch-curious.ngrok-free.app/api/auth/discord';
      
      const canOpen = await Linking.canOpenURL(discordAuthUrl);
      
      if (canOpen) {
        await Linking.openURL(discordAuthUrl);
      } else {
        throw new Error(t('error.err'));
      }
      
    } catch (error: any) {
      Alert.alert(t('error.err'), t('error.err'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleDiscordSuccess = async (tokens: any) => {
    try {
      setIsLoading(true);
      
      await storage.set('access_token', tokens.accessToken);
      await storage.set('refresh_token', tokens.refreshToken);
      await storage.set('user_data', JSON.stringify(tokens.user));
      await storage.set('token_expires', tokens.tokenExpires.toString());
      
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  const handleDiscordError = (error: string) => {
    Alert.alert(t('error.err'), error);
  };

  return {
    loginWithDiscord,
    handleDiscordSuccess,
    handleDiscordError,
    isLoading,
  };
};