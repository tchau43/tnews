import React from 'react';
import { Header } from '@/components/common/Header';
import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function ProfileLayout() {
  const { t } = useTranslation('screens');
  
  return (
    <Stack screenOptions={{ headerShown: true }}>
      {/* <Stack.Screen name="index" /> */}
      <Stack.Screen 
        name="privacy-policy" 
        options={{ header: () => <Header title={t('privacyPolicy')} /> }}
      />
      <Stack.Screen 
        name="personal-data" 
        options={{ header: () => <Header title={t('personalData')} /> }}
      />
      <Stack.Screen 
        name="account-security" 
        options={{ header: () => <Header title={t('accountSecurity')} /> }}
      />
      <Stack.Screen 
        name="language" 
        options={{ header: () => <Header title={t('language')} /> }}
      />
      <Stack.Screen 
        name="push-notification" 
        options={{ header: () => <Header title={t('pushNotification')} /> }}
      />
      <Stack.Screen 
        name="delete-account" 
        options={{ header: () => <Header title={t('deleteAccount')} /> }}
      />
      <Stack.Screen 
        name="support-center" 
        options={{ header: () => <Header title={t('supportCenter')} /> }}
      />
    </Stack>
  );
}