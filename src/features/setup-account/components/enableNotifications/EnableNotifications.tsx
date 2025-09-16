import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import Button from '@/components/common/Button/Button';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EnableNotificationsDark } from '@/assets/svg/EnableNotificationsDark';
import { useThemeStore } from '@/store/themeStore';
import { useColorScheme } from 'react-native';
import { EnableNotificationsLight } from '@/assets/svg/EnableNotificationsLight';

export default function EnableNotifications({
  onNext,
  onSkip,
}: {
  onNext: () => void;
  onSkip?: () => void;
}) {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation('setupAccount');
  const colorScheme = useColorScheme();
  const themeMode = useThemeStore(s => s.themeMode);

  const isDarkTheme =
    themeMode === 'system' ? colorScheme === 'dark' : themeMode === 'dark';

  return (
    <Box mt={insets.top} mx={8} flex={1} justifyContent='space-between'>
      <Box justifyContent='center' alignItems='center'>
        {isDarkTheme ? (
          <EnableNotificationsDark />
        ) : (
          <EnableNotificationsLight />
        )}
      </Box>

      <Box
        paddingBottom={insets.bottom + 6}
        gap={4}
        width={'100%'}
        justifyContent='flex-end'
      >
        <Button
          text={`${t('enableNotifications.enableNotifications')}`}
          contentStyle={{ paddingHorizontal: 13.5 }}
          textStyle={{ fontWeight: 600, fontSize: 16 }}
          onPress={onNext}
        />
        <Button
          variant='text'
          text={t('enableNotifications.noThanks')}
          contentStyle={{ paddingHorizontal: 13.5 }}
          textStyle={{ fontWeight: 600, fontSize: 16 }}
          onPress={onSkip ?? onNext}
        />
      </Box>
    </Box>
  );
}
