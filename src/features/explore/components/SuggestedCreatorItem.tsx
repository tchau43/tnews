import React from 'react';
import type { FC } from 'react';
import VerifiedBadgeIcon from '@/assets/icons/svg/VerifiedBadgeIcon';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { Image, StyleSheet } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';

type SuggestedCreatorItemProps = {
  id: string;
  name: string;
  avatar: ImageSourcePropType;
  username: string;
};

const SuggestedCreatorItem: FC<SuggestedCreatorItemProps> = ({
  id,
  name,
  avatar,
  username,
}) => {
  const { colors } = useTheme();

  const router = useRouter();
  return (
    <Box
      alignItems='center'
      onPress={() =>
        router.push({
          pathname: '/publisher/[id]',
          params: { id },
        })
      }
      accessibilityRole='button'
      accessibilityLabel={`Open ${name}'s author page`}
      hitSlop={8}
    >
      <Image source={avatar} style={styles.creatorAvatar} />

      <Box flexDirection='row' gap={2} alignItems='center' mt={8}>
        <Text fontSize={14} fontWeight='medium'>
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
