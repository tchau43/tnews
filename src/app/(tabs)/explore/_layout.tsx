// app/(tabs)/explore/_layout.tsx
import { defaultStackScreenOptions } from '@/navigation/defaultStackOptions';
import { Stack } from 'expo-router';
import React from 'react';
export default function ExploreLayout() {
  return (
    <Stack screenOptions={defaultStackScreenOptions}>
      <Stack.Screen name='index' />
    </Stack>
  );
}
