import React from 'react';
import { Stack } from 'expo-router';
import { ThemeProvider } from '@react-navigation/native';
import { useColorScheme } from 'react-native';
import { lightThemeInternal, darkThemeInternal } from '@/theme';

export default function InternalLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider
      value={colorScheme === 'dark' ? darkThemeInternal : lightThemeInternal}
    >
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name='(tabs)' />
        {/* <Stack.Screen name='create-leave-request' /> */}
      </Stack>
    </ThemeProvider>
  );
}