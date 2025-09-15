import React from 'react';
import { Stack } from 'expo-router';
import { Platform } from 'react-native';

export default function LeaveRequestLayout() {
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
