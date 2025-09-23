import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import CustomModal from '@/components/modal/CustomModal';
import { useTranslation } from 'react-i18next';

interface ErrorPopupProps {
  visible: boolean;
  onClose: () => void;
  error?: string | Error | null;
  title?: string;
  message?: string;
}

export default function ErrorPopup({
  visible,
  onClose,
  title = 'Lỗi',
  message,
}: ErrorPopupProps) {
  const { t } = useTranslation('attendance');
  return (
    <CustomModal
      visible={visible}
      headerStyle={{ alignItems: 'center' }}
      header={t('error')}
      contentComponent={
        <Box mb={20} mt={16} alignContent='center' paddingX={16}>
          <Text fontSize={FontSize.MEDIUM}>{message}</Text>
        </Box>
      }
      handleClose={onClose}
      handlePressButton={onClose}
      buttonText={t('close')}
      buttonVariant='text-inline'
      footerStyle={{ alignItems: 'flex-end' }}
      showCloseButton={true}
    />
  );
}
