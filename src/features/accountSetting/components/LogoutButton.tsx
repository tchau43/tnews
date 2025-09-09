import React, { useState } from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import Logout05 from '@/assets/icons/svg/Logout05';
import { useTranslation } from 'react-i18next';
import { LogoutDialog } from './LogoutDialog';

export interface LogoutButtonProps {
  onPress?: () => void;
}

export const LogoutButton: React.FC<LogoutButtonProps> = ({ onPress }) => {
  const { colors } = useTheme();
  const { t } = useTranslation('accountSetting');
  const [showDialog, setShowDialog] = useState(false);

  const handleLogout = () => {
    setShowDialog(true);
  };

  const handleConfirmLogout = () => {
    setShowDialog(false);
    onPress?.();
  };

  const handleCancelLogout = () => {
    setShowDialog(false);
  };

  return (
    <>
      <Box alignItems="center" justifyContent="center" px={16} pb={16}>
        <TouchableOpacity
          style={[styles.logoutButton, { borderColor: colors.error }]}
          onPress={handleLogout}
          accessibilityRole="button"
          accessibilityLabel={t('logout.title')}
        >
          <Box flexDirection="row" alignItems="center" gap={8}>
            <Logout05 size={20} color={colors.error} />
            <Text fontSize={FontSize.LARGE} color={colors.error} fontWeight="bold">
              {t('logout.title')}
            </Text>
          </Box>
        </TouchableOpacity>
      </Box>

      <LogoutDialog
        visible={showDialog}
        onClose={handleCancelLogout}
        onConfirm={handleConfirmLogout}
      />
    </>
  );
};

const styles = StyleSheet.create({
  logoutButton: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 28,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
