import React from 'react';
import { Stack } from 'expo-router';
import { Platform } from 'react-native';
import { useTranslation } from 'react-i18next';

export default function ExploreLayout() {
  const { t } = useTranslation('topic');
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        ...(Platform.OS === 'ios'
          ? { animation: 'simple_push', animationDuration: 300 }
          : { animation: 'slide_from_right' }),
      }}
    >
      <Stack.Screen name='index' options={{ headerShown: false }} />
      <Stack.Screen name='search' options={{ headerShown: false }} />
      <Stack.Screen name='topics' options={{ title: t('topicsTitle') }} />
    </Stack>
  );
}
