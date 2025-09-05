// app/(tabs)/saved/_layout.tsx
import { Stack } from 'expo-router';
import React from 'react';

export default function SavedLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'simple_push',
        animationDuration: 300,
      }}
    >
      <Stack.Screen name="index" />
    </Stack>
  );
}