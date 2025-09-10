import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';

export interface UserProfileProps {
  name: string;
  email: string;
  avatarUri?: string;
}

export const UserProfile: React.FC<UserProfileProps> = ({
  name,
  email,
  avatarUri = 'https://via.placeholder.com/80x80/808080/FFFFFF?text=JD',
}) => {
  const { colors } = useTheme();
  return (
    <Box flexDirection="row" alignItems="center" gap={16} pl={16} pr={16}>
      <Box alignItems="center" justifyContent="center">
        <Image
          source={{ uri: avatarUri }}
          style={[styles.avatar, { backgroundColor: colors.border }]}
        />
      </Box>
      <Box flexDirection="column" gap={8}>
        <Text fontSize={FontSize.EXTRA_LARGE} fontWeight="semibold">
          {name}
        </Text>
        <Text fontSize={FontSize.MEDIUM} color={colors.textSecondary}>
          {email}
        </Text>
      </Box>
    </Box>
  );
};

const styles = StyleSheet.create({
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 40,
    backgroundColor: '#e0e0e0',
  },
});
