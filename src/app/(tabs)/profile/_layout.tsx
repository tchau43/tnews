import React from 'react';
import { useTranslation } from 'react-i18next';
import { Stack } from 'expo-router';

export default function ProfileStackLayout() {
  const { t } = useTranslation('screens');
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerTitle: t('profile'),
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="personal-data"
        options={{
          headerTitle: t('personalData'),
        }}
      />
      <Stack.Screen
        name="account-security"
        options={{
          headerTitle: t('accountSecurity'),
        }}
      />
      <Stack.Screen
        name="delete-account"
        options={{
          headerTitle: t('deleteAccount'),
          presentation: 'modal',
        }}
      />
    </Stack>
  );
}
