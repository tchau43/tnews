import React, { useEffect, useRef } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Box } from '@/components/common/Layout/Box';
import { useDiscordAuth } from '@/features/auth/hooks/useDiscordAuth';


export default function OAuthCallbackScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const hasProcessed = useRef(false);

  const { processDiscordCallback } = useDiscordAuth();

  useEffect(() => {
    const handleOAuthCallback = async () => {
      if (hasProcessed.current) {
        console.log('OAuth callback already processed, skipping...');
        return;
      }

      try {
        hasProcessed.current = true;

        const accessToken = params.accessToken as string;
        const refreshToken = params.refreshToken as string;
        const error = params.error as string;
        const errorDescription = params.error_description as string;

        console.log('OAuth Callback params:', {
          hasAccessToken: !!accessToken,
          hasRefreshToken: !!refreshToken,
          error,
        });

        if (error && error !== '') {
          throw new Error(
            errorDescription || error || 'Discord authentication failed',
          );
        }

        if (
          !accessToken ||
          !refreshToken ||
          accessToken === '' ||
          refreshToken === ''
        ) {
          throw new Error('Missing tokens from Discord authentication');
        }

        await processDiscordCallback({ accessToken, refreshToken });

        setTimeout(() => {
          router.replace('/');
        }, 500);
      } catch (error: any) {
        console.error('OAuth callback error:', error);
        hasProcessed.current = false;
      }
    };

    if (params && Object.keys(params).length > 0 && !hasProcessed.current) {
      handleOAuthCallback();
    }
  }, [params, router, processDiscordCallback]);

  return (
    <Box>
    </Box>
  );
}
