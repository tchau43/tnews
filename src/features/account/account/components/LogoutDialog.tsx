import React, { useEffect } from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import Button from '@/components/common/Button';
import ButtonSecondary from '@/components/common/Button/ButtonSecondary';
import RedAlert from '@/assets/icons/svg/RedAlert';
import BottomSheet from '@/components/common/BottomSheet/BottomSheet';
import { useBottomSheet } from '@/hooks/useBottomSheet';

export interface LogoutDialogProps {
  onClose: () => void;
  visible: boolean;
  onConfirm: () => void;
}

export const LogoutDialog: React.FC<LogoutDialogProps> = ({
  onClose,
  visible,
  onConfirm,
}) => {
  const { colors } = useTheme();
  const { t } = useTranslation('account');
  const { ref: bottomSheetRef, present, dismiss } = useBottomSheet();

  useEffect(() => {
    if (visible) {
      present();
    } else {
      dismiss();
    }
  }, [visible, present, dismiss]);

  return (
    <BottomSheet
      ref={bottomSheetRef}
      enableBackdropClose
      onDismiss={onClose}
    >
      <Box p={24} w='100%'>
        <Box alignItems='center' mb={32}>
          <RedAlert size={76} />
        </Box>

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

        <Box flexDirection='row' gap={12}>
          <Box flex={1}>
            <ButtonSecondary
              text={t('logout.confirm')}
              variant='tertiary-outline'
              onPress={() => {
                dismiss();
                onConfirm();
              }}
              contentStyle={{
                borderWidth: 1,
                borderColor: colors.error,
                paddingVertical: 12,
              }}
              textStyle={{
                fontWeight: 'bold',
                fontSize: FontSize.LARGE,
              }}
              outlineBaseColor={colors.error}
              outlineAlpha={0.2}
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
