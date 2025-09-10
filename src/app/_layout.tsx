import 'react-native-reanimated';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import React, { Suspense, useEffect } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import initI18n from '@/i18n/config';
import { darkTheme, lightTheme } from '@/theme';
import { ThemeProvider } from '@react-navigation/native';
import { queryClient } from '@/lib/react-query';
import { useColorScheme } from 'react-native';
import { AsyncFont } from '@/components/common/AsyncFont/AsyncFont';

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
  const colorScheme = useColorScheme();
  return (
    <Suspense fallback={<SplashFallback />}>
      <AsyncFont
        src={require('../assets/fonts/Inter-Light.ttf')}
        fontFamily='Inter-Light'
      />
      <AsyncFont
        src={require('../assets/fonts/Inter-LightItalic.ttf')}
        fontFamily='Inter-LightItalic'
      />
      <AsyncFont
        src={require('../assets/fonts/Inter-Regular.ttf')}
        fontFamily='Inter-Regular'
      />
      <AsyncFont
        src={require('../assets/fonts/Inter-Italic.ttf')}
        fontFamily='Inter-Italic'
      />
      <AsyncFont
        src={require('../assets/fonts/Inter-Medium.ttf')}
        fontFamily='Inter-Medium'
      />
      <AsyncFont
        src={require('../assets/fonts/Inter-MediumItalic.ttf')}
        fontFamily='Inter-MediumItalic'
      />
      <AsyncFont
        src={require('../assets/fonts/Inter-SemiBold.ttf')}
        fontFamily='Inter-SemiBold'
      />
      <AsyncFont
        src={require('../assets/fonts/Inter-SemiBoldItalic.ttf')}
        fontFamily='Inter-SemiBoldItalic'
      />
      <AsyncFont
        src={require('../assets/fonts/Inter-Bold.ttf')}
        fontFamily='Inter-Bold'
      />
      <AsyncFont
        src={require('../assets/fonts/Inter-BoldItalic.ttf')}
        fontFamily='Inter-BoldItalic'
      />
      <QueryClientProvider client={queryClient}>
        <ThemeProvider value={colorScheme === 'dark' ? darkTheme : lightTheme}>
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="index" />
              <Stack.Screen name="onboarding" />
              <Stack.Screen name="get-started" />
              <Stack.Screen name="(auth)" />
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="+not-found" />
              <Stack.Screen name="account" />
              <Stack.Screen name='setup_account' />
            <Stack.Screen name='(internal)' />
              <Stack.Screen name="account" />
          </Stack>
        </ThemeProvider>
      </QueryClientProvider>
    </Suspense>
  );
}
