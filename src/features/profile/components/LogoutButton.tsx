import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';

export interface LogoutButtonProps {
  onPress?: () => void;
}

export const LogoutButton: React.FC<LogoutButtonProps> = ({ onPress }) => {
  const { colors } = useTheme();

  return (
    <Box mt={16} alignItems="center" justifyContent="center" px={16} pb={16}>
      <TouchableOpacity
        style={[styles.logoutButton, { borderColor: colors.error }]}
        onPress={onPress}
      >
        <Box flexDirection="row" alignItems="center" gap={8}>
          <Feather name="log-out" size={20} color={colors.error} />
          <Text fontSize={FontSize.LARGE} color={colors.error}>
            Logout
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
