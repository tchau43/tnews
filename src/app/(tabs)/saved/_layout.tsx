import { defaultStackScreenOptions } from '@/navigation/defaultStackOptions';
import { Stack } from 'expo-router';
import React from 'react';
export default function SavedScreen() {
  return (
    <Stack screenOptions={defaultStackScreenOptions}>
      <Stack.Screen name='saved' />
    </Stack>
  );
}
