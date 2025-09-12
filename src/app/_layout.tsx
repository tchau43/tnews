import initI18n from '@/i18n/config';
import { queryClient } from '@/lib/react-query';
import { darkTheme, lightTheme } from '@/theme';
import { ThemeProvider } from '@react-navigation/native';
import { QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { Suspense, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { FontLoader } from '@/components/common/FontLoader/FontLoader';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { initTokenStorage } from '@/lib/authStorage';
initI18n();
void SplashScreen.preventAutoHideAsync().catch(() => {});

// function SplashFallback() {
//   useEffect(
//     () => () => {
//       SplashScreen.hideAsync();
//     },
//     [],
//   );
//   return null;
// }

export default function RootLayout() {
  const colorScheme = useColorScheme();
  useEffect(() => {
    (async () => {
      try {
        await initTokenStorage();
      } catch (e) {
        console.warn('initTokenStorage error', e);
      } finally {
        await SplashScreen.hideAsync().catch(() => {});
      }
    })();
  }, []);
  return (
    <>
      <Suspense>
        <FontLoader />
        <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
        <GestureHandlerRootView style={{ flex: 1 }}>
          <SafeAreaProvider>
            <QueryClientProvider client={queryClient}>
              <ThemeProvider
                value={colorScheme === 'dark' ? darkTheme : lightTheme}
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
                    <Stack.Screen name='account' />
                  </Stack>
                </BottomSheetModalProvider>
              </ThemeProvider>
            </QueryClientProvider>
          </SafeAreaProvider>
        </GestureHandlerRootView>
      </Suspense>
    </>
  );
}
