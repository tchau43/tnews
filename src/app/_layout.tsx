import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import React, { Suspense, useEffect } from 'react';
import 'react-native-reanimated';
import { QueryClientProvider } from '@tanstack/react-query';
import initI18n from '@/i18n/config';
import { darkTheme, lightTheme } from '@/theme';
import { ThemeProvider } from '@react-navigation/native';
import { queryClient } from '@/lib/react-query';
import { useColorScheme } from 'react-native';
import { AsyncFont } from '@/components/common/AsyncFont/AsyncFont';
import { GoBackButton } from '@/components/header/HeaderGoBack';
import { MoreButton } from '@/components/header/HeaderMoreButton';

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
  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;
  const { colors } = theme;
  return (
    <Suspense fallback={<SplashFallback />}>
      {/* Load fonts in suspense */}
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
            </Stack>
        <ThemeProvider value={theme}>
          <Stack
            screenOptions={{
              headerShown: false,
              animation: 'simple_push',
              animationDuration: 300,
              headerStyle: {
                backgroundColor: colors.background,
              },
              headerTitleAlign: 'center',
              headerShadowVisible: false,
            }}
          >
            <Stack.Screen name='(tabs)' options={{ headerShown: false }} />
            <Stack.Screen
              name='notification'
              options={{
                headerShown: true,
                title: 'Notification',
                headerLeft: () => <GoBackButton />,
                headerRight: () => (
                  <MoreButton onPress={() => console.log('More pressed')} />
                ),
              }}
            />
            <Stack.Screen
              name='trending'
              options={{
                headerShown: true,
                title: 'Trending',
                headerLeft: () => <GoBackButton />,
                headerRight: () => (
                  <MoreButton onPress={() => console.log('More pressed')} />
                ),
              }}
            />
            <Stack.Screen
              name='recent_news'
              options={{
                headerShown: true,
                title: 'Recent News',
                headerLeft: () => <GoBackButton />,
                headerRight: () => (
                  <MoreButton onPress={() => console.log('More pressed')} />
                ),
              }}
            />
            <Stack.Screen name='+not-found' />
          </Stack>
          <StatusBar style='auto' />
        </ThemeProvider>
      </QueryClientProvider>
    </Suspense>
  );
}
