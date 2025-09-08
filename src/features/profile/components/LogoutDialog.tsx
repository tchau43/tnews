import React from 'react';
import { Modal, TouchableOpacity } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation('profile');

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Box
        flex={1}
        backgroundColor="rgba(0, 0, 0, 0.5)"
        justifyContent="center"
        alignItems="center"
        px={20}
      >
        <Box
          backgroundColor={colors.background}
          borderRadius={16}
          p={24}
          w="100%"
          maxW={320}
        >
          {/* Warning Icon */}
          <Box alignItems="center" mb={16}>
            <Box
              w={48}
              h={48}
              borderRadius={24}
              backgroundColor={colors.error}
              alignItems="center"
              justifyContent="center"
            >
              <Text fontSize={24} color={colors.onPrimary} fontWeight="bold">
                !
              </Text>
            </Box>
          </Box>

          {/* Title */}
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight="bold"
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
              marginBottom: 24,
              lineHeight: 20,
            }}
          >
            {t('logout.message')}
          </Text>

          {/* Action Buttons */}
          <Box flexDirection="row" gap={12}>
            <TouchableOpacity
              onPress={onClose}
              style={{
                flex: 1,
                paddingVertical: 12,
                paddingHorizontal: 16,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: colors.border,
                backgroundColor: colors.background,
              }}
            >
              <Text
                fontSize={FontSize.MEDIUM}
                fontWeight="medium"
                color={colors.text}
                style={{
                  textAlign: 'center',
                }}
              >
                {t('logout.cancel')}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onConfirm}
              style={{
                flex: 1,
                paddingVertical: 12,
                paddingHorizontal: 16,
                borderRadius: 8,
                backgroundColor: colors.error,
              }}
            >
              <Text
                fontSize={FontSize.MEDIUM}
                fontWeight="medium"
                color={colors.onPrimary}
                style={{
                  textAlign: 'center',
                }}
              >
                {t('logout.confirm')}
              </Text>
            </TouchableOpacity>
          </Box>
        </Box>
      </Box>
    </Modal>
  );
};
