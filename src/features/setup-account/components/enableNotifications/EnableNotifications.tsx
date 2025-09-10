import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { EnableNotificationsImage } from '@/assets/svg/EnableNotificationsImage';
import Button from '@/components/common/Button/Button';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function EnableNotifications({
  onNext,
  onSkip,
}: {
  onNext: () => void;
  onSkip?: () => void;
}) {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation('setupAccount');
  return (
    <Box mt={8} mx={8} flex={1} justifyContent='space-around'>
      <Box justifyContent='center' alignItems='center'>
        <EnableNotificationsImage />
      </Box>

      <Box paddingBottom={insets.bottom + 6} gap={4} width={'100%'}>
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
