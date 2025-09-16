import 'react-native-gesture-handler';
import { initI18n } from '@/i18n/config';
import { queryClient } from '@/lib/react-query';
import { darkTheme, lightTheme } from '@/theme';
import { ThemeProvider } from '@react-navigation/native';
import { QueryClientProvider } from '@tanstack/react-query';
import { Stack, useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { Suspense, use, useEffect } from 'react';
import { Linking, useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FontLoader } from '@/components/common/FontLoader/FontLoader';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { useThemeStore } from '@/store/themeStore';
import { useTranslation } from 'react-i18next';
initI18n();
void SplashScreen.preventAutoHideAsync().catch(() => { });

function SplashFallback() {
  useEffect(
    () => () => {
      SplashScreen.hideAsync().catch(() => { });
    },
    [],
  );
  return null;
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const themeMode = useThemeStore(s => s.themeMode);
  const router = useRouter();
  const { t } = useTranslation('auth');

  useEffect(() => {
    const handleDeepLink = (url: string) => {
      if (url.includes('accessToken') && url.includes('refreshToken')) {
        let urlObj;
        try {
          if (url.startsWith('teasernews://oauth-callback')) {
            urlObj = new URL(
              url.replace('teasernews://', 'https://dummy.com/'),
            );
          } else if (url.startsWith('teasernews://?')) {
            urlObj = new URL(
              url.replace('teasernews://', 'https://dummy.com/'),
            );
          } else {
            throw new Error(t('error.err'));
          }

          const accessToken = urlObj.searchParams.get('accessToken');
          const refreshToken = urlObj.searchParams.get('refreshToken');
          const error = urlObj.searchParams.get('error');
          const errorDescription = urlObj.searchParams.get('error_description');

          router.push({
            pathname: '/oauth-callback',
            params: {
              accessToken: accessToken || '',
              refreshToken: refreshToken || '',
              error: error || '',
              error_description: errorDescription || '',
            },
          });
        } catch {
          router.push({
            pathname: '/oauth-callback',
            params: {
              error: 'parse_error',
            },
          });
        }
      }
    };

    const subscription = Linking.addEventListener('url', ({ url }) => {
      handleDeepLink(url);
    });

    Linking.getInitialURL().then(url => {
      if (url) {
        handleDeepLink(url);
      }
    });

    return () => subscription?.remove();
  }, [router]);

  return (
    <>
      <Suspense fallback={<SplashFallback />}>
        <FontLoader />
        <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
        <GestureHandlerRootView style={{ flex: 1 }}>
          <KeyboardProvider>
            <SafeAreaProvider>
              <QueryClientProvider client={queryClient}>
                <ThemeProvider
                  value={
                    (themeMode === 'system' ? colorScheme === 'dark' : themeMode === 'dark')
                      ? darkTheme
                      : lightTheme
                  }
                >
                  <BottomSheetModalProvider>
                    <Stack
                      screenOptions={{ headerShown: false }}
                    // initialRouteName='setup_account'
                    >
                      <Stack.Screen name='index' />
                      <Stack.Screen name='onboarding' />
                      <Stack.Screen name='get-started' />
                      {/* <Stack.Screen name='setup_account' /> */}
                      <Stack.Screen name='(auth)' />
                      <Stack.Screen name='(tabs)' />
                      <Stack.Screen name='+not-found' />
                        <Stack.Screen name='oauth-callback' />
                    </Stack>
                  </BottomSheetModalProvider>
                </ThemeProvider>
              </QueryClientProvider>
            </SafeAreaProvider>
          </KeyboardProvider>
        </GestureHandlerRootView>
      </Suspense>
    </>
  );
}
