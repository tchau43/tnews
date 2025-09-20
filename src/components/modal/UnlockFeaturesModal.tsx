import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import CustomModal from './CustomModal';
import { useTranslation } from 'react-i18next';
import { colors } from '@/theme/colors';
import { useTheme } from '@react-navigation/native';

interface UnlockFeaturesModalProps {
  visible: boolean;
  onClose: () => void;
  onSignIn: () => void;
  onMaybeLater: () => void;
}

export default function UnlockFeaturesModal({
  visible,
  onClose,
  onSignIn,
  onMaybeLater,
}: UnlockFeaturesModalProps) {
  const { t } = useTranslation('home');
  const { colors } = useTheme();
  const ContentComponent = () => (
    <Box alignItems='center' gap={16} paddingY={8}>
      <Text fontSize={16} color={colors.textSecondary} align='center'>
        {t('unlockSubTitle')}
      </Text>
    </Box>
  );

  return (
    <CustomModal
      visible={visible}
      handleClose={onClose}
      header={t('unlock')}
      contentComponent={<ContentComponent />}
      buttonText={t('signIn')}
      buttonVariant='primary'
      handlePressButton={onSignIn}
      secondaryButtonText={t('later')}
      secondButtonVariant='text'
      onPressSecondaryButton={onMaybeLater}
      showCloseButton={false}
      headerStyle={{
        alignItems: 'center',
        marginBottom: 8,
      }}
      bodyStyle={{
        marginBottom: 24,
      }}
      footerStyle={{
        gap: 8,
      }}
    />
  );
}
