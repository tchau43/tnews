import React from 'react';
import type { FC } from 'react';
import VerifiedBadgeIcon from '@/assets/icons/svg/VerifiedBadgeIcon';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { colors } from '@/theme/colors';
import { Image, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';

type SuggestedCreatorItemProps = {
  name: string;
  avatar: string;
  username: string;
};

const SuggestedCreatorItem: FC<SuggestedCreatorItemProps> = ({
  name,
  avatar,
  username,
}) => {
  const { colors } = useTheme();

  return (
    <Box alignItems='center'>
      <Image source={{ uri: avatar }} style={styles.creatorAvatar} />

      <Box flexDirection='row' gap={2} alignItems='center' mt={8}>
        <Text fontSize={14} color={colors.text} fontWeight='medium'>
          {name}
        </Text>
        <VerifiedBadgeIcon />
      </Box>

      <Text fontSize={12} color={colors.textSecondary}>
        @{username}
      </Text>
    </Box>
  );
};

const styles = StyleSheet.create({
  creatorAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
});

export default SuggestedCreatorItem;
