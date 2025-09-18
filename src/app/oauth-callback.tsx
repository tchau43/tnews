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
          throw new Error('oauth_missing_tokens');
        }

        await processDiscordCallback({ accessToken, refreshToken });

        const timer = setTimeout(() => {
          router.replace('/(tabs)');
        }, 100);
        return () => clearTimeout(timer);
      } catch (error: unknown) {
        console.error(error);
        hasProcessed.current = false;
        setTimeout(() => router.replace('/(auth)/login'), 50);
      }
    };
    let timer: ReturnType<typeof setTimeout> | null = null;
    if (params && Object.keys(params).length > 0 && !hasProcessed.current) {
      handleOAuthCallback()
        .then(() => {
          timer = setTimeout(() => router.replace('/(tabs)'), 100);
        })
        .catch(() => {
        });
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [params, router, processDiscordCallback]);

  return <Box></Box>;
}
