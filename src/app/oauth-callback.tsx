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

        const pick = (v: string | string[] | undefined) =>
          Array.isArray(v) ? v[0] : v;
        const accessToken = pick(params.accessToken);
        const refreshToken = pick(params.refreshToken);
        const error = params.error as string;
        const errorDescription = params.error_description as string;

        if (error && error !== '') {
          throw new Error(errorDescription || error);
        }

        if (
          !accessToken ||
          !refreshToken ||
          accessToken === '' ||
          refreshToken === ''
        ) {
          throw new Error(error);
        }

        await processDiscordCallback({ accessToken, refreshToken });

        const timer = setTimeout(() => {
          router.replace('/'); // consider '/(tabs)' for consistency with other routes
        }, 500);
        return () => clearTimeout(timer);
      } catch (error: any) {
        console.error(error);
        hasProcessed.current = false;
      }
    };
    let timer: ReturnType<typeof setTimeout> | null = null;
    if (params && Object.keys(params).length > 0 && !hasProcessed.current) {
      handleOAuthCallback().then(() => {
        timer = setTimeout(() => router.replace('/'), 500);
      });
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [params, router, processDiscordCallback]);

  return <Box></Box>;
}
