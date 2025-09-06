import React from 'react';
import { Stack } from 'expo-router';
import { Platform } from 'react-native';

export default function ExploreLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        ...(Platform.OS === 'ios'
          ? { animation: 'simple_push', animationDuration: 300 }
          : { animation: 'slide_from_right' }),
      }}
    >
      <Stack.Screen name='index' />
      <Stack.Screen name='search' />
    </Stack>
  );
}
