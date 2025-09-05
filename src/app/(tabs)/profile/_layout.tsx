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
      <Stack.Screen
        name="about"
        options={{ headerTitle: t('about') }}
      />
      <Stack.Screen
        name="language"
        options={{ headerTitle: t('language') }}
      />
      <Stack.Screen
        name="privacy-policy"
        options={{ headerTitle: t('privacyPolicy') }}
      />
      <Stack.Screen
        name="push-notification"
        options={{ headerTitle: t('pushNotification') }}
      />
      <Stack.Screen
        name="support-center"
        options={{ headerTitle: t('supportCenter') }}
      />
    </Stack>
  );
}
