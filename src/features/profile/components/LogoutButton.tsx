import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import Logout05 from '@/components/common/Icons/Logout05';
import { useTranslation } from 'react-i18next';

export interface LogoutButtonProps {
  onPress?: () => void;
}

export const LogoutButton: React.FC<LogoutButtonProps> = ({ onPress }) => {
  const { colors } = useTheme();
  const { t } = useTranslation('profile');

  return (
    <Box mt={36} alignItems="center" justifyContent="center" px={16} pb={16}>
      <TouchableOpacity
        style={[styles.logoutButton, { borderColor: colors.error }]}
        onPress={onPress}
        disabled={!onPress}
        accessibilityRole="button"
      >
        <Box flexDirection="row" alignItems="center" gap={8}>
          <Logout05 size={20} color={colors.error} />
          <Text fontSize={FontSize.LARGE} color={colors.error} fontWeight="bold">
            {t('logout')}
          </Text>
        </Box>
      </TouchableOpacity>
    </Box>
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
