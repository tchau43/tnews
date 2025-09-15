import React from 'react';
import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Platform } from 'react-native';

export default function LeaveRequestLayout() {
  const { t } = useTranslation('topic');
  return (
    <Stack
      screenOptions={{
        ...(Platform.OS === 'ios'
          ? { animation: 'simple_push', animationDuration: 300 }
          : { animation: 'slide_from_right' }),
        headerTitleAlign: 'center',
        headerShown: false,
      }}
    >
      <Stack.Screen name='index' options={{ headerShown: false }} />
      <Stack.Screen name='leave-request-history' />
    </Stack>
  );
}
