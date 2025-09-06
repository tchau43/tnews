import { Header } from "@/components/common/Header";
import { Stack } from "expo-router";
import { useTranslation } from 'react-i18next';

export default function ProfileLayout() {
  const { t } = useTranslation('screens');
  
  return (
    <Stack screenOptions={{ headerShown: true }}>
      {/* <Stack.Screen name="index" /> */}
      <Stack.Screen 
        name="privacy-policy" 
        options={{ headerTitle: t('privacyPolicy'), header: () => <Header title={t('privacyPolicy')} /> }}
      />
      <Stack.Screen 
        name="personal-data" 
        options={{ headerTitle: t('personalData'), header: () => <Header title={t('personalData')} /> }}
      />
      <Stack.Screen 
        name="account-security" 
        options={{ headerTitle: t('accountSecurity'), header: () => <Header title={t('accountSecurity')} /> }}
      />
      <Stack.Screen 
        name="language" 
        options={{ headerTitle: t('language'), header: () => <Header title={t('language')} /> }}
      />
      <Stack.Screen 
        name="push-notification" 
        options={{ headerTitle: t('pushNotification'), header: () => <Header title={t('pushNotification')} /> }}
      />
      <Stack.Screen 
        name="delete-account" 
        options={{ headerTitle: t('deleteAccount'), header: () => <Header title={t('deleteAccount')} /> }}
      />
      <Stack.Screen 
        name="support-center" 
        options={{ headerTitle: t('supportCenter'), header: () => <Header title={t('supportCenter')} /> }}
      />
    </Stack>
  );
}