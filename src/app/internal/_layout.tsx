import React from 'react';
import { Stack } from 'expo-router';
import { ThemeProvider } from '@react-navigation/native';
import { useColorScheme } from 'react-native';
import { lightThemeInternal, darkThemeInternal } from '@/theme';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';

export default function InternalLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider
      value={colorScheme === 'dark' ? darkThemeInternal : lightThemeInternal}
    >
      <BottomSheetModalProvider>
        <Stack screenOptions={{ headerShown: false }}></Stack>
      </BottomSheetModalProvider>
    </ThemeProvider>
  );
}
