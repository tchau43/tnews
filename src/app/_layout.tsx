import initI18n from '@/i18n/config';
import { QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { Suspense, useEffect } from 'react';
import 'react-native-reanimated';

import { queryClient } from '@/lib/react-query';
import { useThemeStore } from '@/store/themeStore';
import { darkTheme, lightTheme } from '@/theme';
import { ThemeProvider } from '@react-navigation/native';

import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { FontLoader } from '@/components/common/FontLoader/FontLoader';
initI18n();
SplashScreen.preventAutoHideAsync();

function SplashFallback() {
  useEffect(
    () => () => {
      SplashScreen.hideAsync();
    },
    [],
  );
  return null;
}

export default function RootLayout() {
  const { colorScheme } = useThemeStore(); // Dùng Zustand store

  // console.log('🚀 ~ RootLayout ~ colorScheme:', colorScheme);
  // console.log('🚀 ~ RootLayout ~ lightTheme:', lightTheme);
  // console.log('🚀 ~ RootLayout ~ lightTheme.components:', lightTheme.components);
  // console.log('🚀 ~ RootLayout ~ lightTheme.components.button:', lightTheme.components?.button);

  return (
    <>
      <Suspense fallback={<SplashFallback />}>
        <FontLoader />

        {/* Bỏ duplicate QueryClientProvider và ThemeProvider */}
        <StatusBar style='auto' />
      </Suspense>
      <SafeAreaProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <QueryClientProvider client={queryClient}>
            <ThemeProvider
              value={colorScheme === 'dark' ? darkTheme : (lightTheme as any)}
            >
              {/* <ThemeProvider value={lightTheme}> */}
              <BottomSheetModalProvider>
                <Stack>
                  <Stack.Screen
                    name='(tabs)'
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen name='+not-found' />
                </Stack>
              </BottomSheetModalProvider>
            </ThemeProvider>
          </QueryClientProvider>
        </GestureHandlerRootView>
      </SafeAreaProvider>
    </>
  );
}
