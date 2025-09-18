import React, { useEffect, useRef } from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import Button from '@/components/common/Button';
import RedAlert from '@/assets/icons/svg/RedAlert';
import BottomSheet, { type AppBottomSheetRef } from '@/components/common/BottomSheet/BottomSheet';

export interface LogoutDialogProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const LogoutDialog: React.FC<LogoutDialogProps> = ({
  visible,
  onClose,
  onConfirm,
}) => {
  const { colors } = useTheme();
  const { t } = useTranslation('account');
  const bottomSheetRef = useRef<AppBottomSheetRef>(null);

  useEffect(() => {
    if (visible) {
      bottomSheetRef.current?.present();
    } else {
      // Prefer close() for consistency with other components using BottomSheet
      bottomSheetRef.current?.close();
    }
  }, [visible]);

  return (
    <BottomSheet
      ref={bottomSheetRef}
      snapPoints={['40%']}
      enableBackdropClose
      onDismiss={onClose}
      // onChange not needed; onDismiss will propagate close
    >
      <Box p={24} w='100%' justifyContent='flex-end' flex={1}>
        {/* Warning Icon */}
        <Box alignItems='center' mb={32}>
          <RedAlert size={76} />
        </Box>

        {/* Title */}
        <Text
          fontSize={24}
          fontWeight='bold'
          color={colors.text}
          style={{
            textAlign: 'center',
            marginBottom: 8,
          }}
        >
          {t('logout.title')}
        </Text>

        {/* Message */}
        <Text
          fontSize={FontSize.MEDIUM}
          color={colors.textSecondary}
          style={{
            textAlign: 'center',
            marginBottom: 32,
            lineHeight: 20,
          }}
        >
          {t('logout.message')}
        </Text>

        {/* Action Buttons */}
        <Box flexDirection='row' gap={12}>
          <Box flex={1}>
            <Button
              text={t('logout.confirm')}
              variant='tertiary'
              onPress={onConfirm}
              contentStyle={{
                backgroundColor: colors.background,
                borderWidth: 1,
                borderColor: colors.error,
                paddingVertical: 12,
              }}
              textStyle={{
                color: colors.error,
                fontWeight: 'bold',
                fontSize: FontSize.LARGE,
              }}
            />
          </Box>

          <Box flex={1}>
            <Button
              text={t('logout.cancel')}
              variant='primary'
              onPress={onClose}
              contentStyle={{
                backgroundColor: colors.primary,
                paddingVertical: 12,
              }}
              textStyle={{
                color: colors.background,
                fontWeight: 'bold',
                fontSize: FontSize.LARGE,
              }}
            />
          </Box>
        </Box>
      </Box>
    </BottomSheet>
  );
};
