// app/(tabs)/profile/_layout.tsx
import { defaultStackScreenOptions } from '@/navigation/defaultStackOptions';
import { Stack } from 'expo-router';
import React from 'react';
export default function ProfileLayout() {
  return (
    <Stack screenOptions={defaultStackScreenOptions}>
      <Stack.Screen name='index' />
      <Stack.Screen name='edit-profile' />
      <Stack.Screen name='settings' />
    </Stack>
  );
}
