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
      {[
        { name: 'personal-data', key: 'personalData' },
        { name: 'account-security', key: 'accountSecurity' },
        {
          name: 'delete-account',
          key: 'deleteAccount',
          options: { presentation: 'modal' as const },
        },
        { name: 'about', key: 'about' },
        { name: 'language', key: 'language' },
        { name: 'privacy-policy', key: 'privacyPolicy' },
        { name: 'push-notification', key: 'pushNotification' },
        { name: 'support-center', key: 'supportCenter' },
      ].map(({ name, key, options }) => (
        <Stack.Screen
          key={name}
          name={name}
          options={{ headerTitle: t(key as any), ...(options ?? {}) }}
        />
      ))}
    </Stack>
  );
}
