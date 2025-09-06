import React from 'react';
import { useTranslation } from 'react-i18next';
import { Stack } from 'expo-router';

export default function ProfileStackLayout() {
  const { t } = useTranslation('screens');
  return (
    <Stack
      screenOptions={{
        // headerShown: false,
        headerTitleAlign: 'center',
      }}
    >
      <Stack.Screen
        name='index'
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
