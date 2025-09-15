import React from 'react';
import type { User } from '../../types/setup-account';
import { Text } from '@/components/common/Text/Text';
import { useTranslation } from 'react-i18next';
import { Box } from '@/components/common/Layout/Box';
import { TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';

const UserItem = ({
  user,
  onToggleFollow,
}: {
  user: User;
  onToggleFollow: (id: string) => void;
}) => {
  const { colors } = useTheme();
  const { t } = useTranslation('setupAccount');
  return (
    <Box flexDirection='row' alignItems='center' marginBottom={24}>
      <Image
        source={require('@/assets/images/Avatars.png')}
        accessibilityIgnoresInvertColors
        accessible
        accessibilityLabel='User avatar'
      />
      <Box flex={1} marginX={12}>
        <Text fontSize={14} fontWeight='semibold'>
          {user.name}
        </Text>
        <Text fontSize={12} fontWeight='light'>
          @{user.handle}
        </Text>
      </Box>
      <TouchableOpacity
        onPress={() => onToggleFollow(user.id)}
        hitSlop={8}
        accessibilityRole='button'
        style={[
          styles.button,
          { backgroundColor: user.isFollowed ? colors.card : colors.primary },
        ]}
        activeOpacity={0.85}
      >
        <Text
          fontWeight='semibold'
          fontSize={12}
          color={user.isFollowed ? colors.text : colors.onPrimary}
        >
          {user.isFollowed ? t('topics.following') : t('topics.follow')}
        </Text>
      </TouchableOpacity>
    </Box>
  );
};

export default UserItem;

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 100,
  },
});
