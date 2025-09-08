import React from 'react';
import { Modal, TouchableOpacity } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import Button  from '@/components/common/Button';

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
      animationType="slide"
      onRequestClose={onClose}
    >
      <Box
        flex={1}
        backgroundColor="rgba(0, 0, 0, 0.5)"
        justifyContent="flex-end"
      >
        <Box
          backgroundColor={colors.background}
          borderTopLeftRadius={20}
          borderTopRightRadius={20}
          p={24}
          w="100%"
          minHeight={375} 
          justifyContent="flex-end"
        >
          {/* Warning Icon */}
          <Box alignItems="center" mb={16}>
            <Box
              w={48}
              h={48}
              borderRadius={24}
              backgroundColor="#FEE2E2"
              alignItems="center"
              justifyContent="center"
            >
              <Text fontSize={24} color="#DC2626" fontWeight="bold">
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
            <Button
              text={t('logout.cancel')}
              variant="secondary"
              onPress={onClose}
              style={{
                borderColor: colors.error,
              }}
            />

            <Button
              text={t('logout.confirm')}
              variant="primary"
              onPress={onConfirm}
            />
          </Box>
        </Box>
      </Box>
    </Modal>
  );
};
