import React from 'react';
import { Stack } from 'expo-router';
import { Platform } from 'react-native';

export default function LeaveRequestLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        ...Platform.select({
          ios: { animation: 'simple_push', animationDuration: 300 },
          android: { animation: 'slide_from_right' },
          default: { animation: 'slide_from_right' },
        }),
      }}
    >
      <Stack.Screen name='index' />
      <Stack.Screen name='create-leave-request' />
    </Stack>
  );
}
