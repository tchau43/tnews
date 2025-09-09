import React from 'react';
import { Header } from '@/components/common/Header';
import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function ProfileLayout() {
  const { t } = useTranslation('screens');

  // Helper to avoid repeating the inline header everywhere
  const headerFor = (key: string) => () => <Header title={t(key as any)} />;

  return (
    <Stack screenOptions={{ headerShown: true }}>
      {/* <Stack.Screen name="index" /> */}
      <Stack.Screen
        name='privacy-policy'
        options={{ header: headerFor('privacyPolicy') }}
      />
      <Stack.Screen
        name='personal-data'
        options={{ header: headerFor('personalData') }}
      />
      <Stack.Screen
        name='account-security'
        options={{ header: headerFor('accountSecurity') }}
      />
      <Stack.Screen
        name='language'
        options={{ header: headerFor('language') }}
      />
      <Stack.Screen
        name='push-notification'
        options={{ header: headerFor('pushNotification') }}
      />
      <Stack.Screen
        name='delete-account'
        options={{ header: headerFor('deleteAccount') }}
      />
      <Stack.Screen
        name='support-center'
        options={{ header: headerFor('supportCenter') }}
      />
      <Stack.Screen
        name='terms-and-conditions'
        options={{ header: headerFor('termsAndConditions') }}
      />
    </Stack>
  );
}
