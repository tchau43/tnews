import React from 'react';
import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Header } from '@/components/common/Header';
export default function AccountStackLayout() {
  const { t } = useTranslation('screens');

  const headerFor = (key: string) => {
    const HeaderForKey = () => <Header title={t(key as any)} />;
    HeaderForKey.displayName = `Header(${key})`;
    return HeaderForKey;
  };

  return (
    // <GestureHandlerRootView style={{ flex: 1 }}>
    //   <BottomSheetModalProvider>
        <Stack>
          {[
            { name: 'personal-data', key: 'personalData' },
            { name: 'account-security', key: 'accountSecurity' },
            {
              name: 'delete-account',
              key: 'deleteAccount',
              options: {
                presentation: 'modal' as const,
              },
            },
            { name: 'about', key: 'about' },
            { name: 'language', key: 'language' },
            { name: 'privacy-policy', key: 'privacyPolicy' },
            { name: 'push-notification', key: 'pushNotification' },
            { name: 'support-center', key: 'supportCenter' },
            { name: 'terms-and-conditions', key: 'termsAndConditions' },
          ].map(({ name, key, options }) => (
            <Stack.Screen
              key={name}
              name={name}
              options={{
                header: headerFor(key),
                ...options
              }}
            />
          ))}
        </Stack>
    //   </BottomSheetModalProvider>
    // </GestureHandlerRootView>
  );
}