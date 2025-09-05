import React from 'react';
import { Stack } from 'expo-router';

export default function ExploreLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'simple_push',
        animationDuration: 300,
      }}
    >
      <Stack.Screen name='index' />
      <Stack.Screen name='search' />
    </Stack>
  );
}
