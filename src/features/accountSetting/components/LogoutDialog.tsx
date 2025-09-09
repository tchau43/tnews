import React from 'react';
import { Modal } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import Button from '@/components/common/Button';
import RedAlert from '@/assets/icons/svg/RedAlert';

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
  const { t } = useTranslation('accountSetting');

  return (
    <Modal
      visible={visible}
      transparent
      animationType='slide'
      onRequestClose={onClose}
    >
      <Box
        flex={1}
        backgroundColor='rgba(0, 0, 0, 0.5)'
        justifyContent='flex-end'
      >
        <Box
          backgroundColor={colors.background}
          borderTopLeftRadius={20}
          borderTopRightRadius={20}
          p={24}
          w='100%'
          h={340}
          justifyContent='flex-end'
        >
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
      </Box>
    </Modal>
  );
};
