import { FontLoader } from '@/components/common/FontLoader/FontLoader';
import { initI18n } from '@/i18n/config';
import { queryClient } from '@/lib/react-query';
import { useNewsDetailZustand } from '@/store/newsDetailZustand';
import { useThemeStore } from '@/store/themeStore';
import { darkTheme, lightTheme } from '@/theme';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { ThemeProvider } from '@react-navigation/native';
import { QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { Suspense, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

initI18n();
void SplashScreen.preventAutoHideAsync().catch(() => {});

function SplashFallback() {
  useEffect(
    () => () => {
      SplashScreen.hideAsync().catch(() => {});
    },
    [],
  );
  return null;
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const themeMode = useThemeStore(s => s.themeMode);
  const { setOveride } = useNewsDetailZustand();
  useEffect(() => {
    setOveride(false);
  }, [themeMode]);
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
                    (
                      themeMode === 'system'
                        ? colorScheme === 'dark'
                        : themeMode === 'dark'
                    )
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
                      <Stack.Screen name='internal' />
                      <Stack.Screen name='(auth)' />
                      <Stack.Screen name='(tabs)' />
                      <Stack.Screen name='+not-found' />
                      <Stack.Screen name='account' />
                      <Stack.Screen name='internal' />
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
