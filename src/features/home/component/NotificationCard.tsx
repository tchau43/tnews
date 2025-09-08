import React, { memo, useCallback } from 'react';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import type { NotificationItem } from '@/features/home/api/notification.api';
import type { ViewStyle, StyleProp } from 'react-native';

type Props = {
  item: NotificationItem;
  onPress?: (item: NotificationItem) => void;
  style?: StyleProp<ViewStyle>;
};

export const NotificationItemCard = memo(function NotificationItemCard({
  item,
  onPress,
  style,
}: Props) {
  const { colors } = useTheme();

  const handlePress = useCallback(() => {
    onPress?.(item);
  }, [onPress, item]);

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.7}
      style={[styles.card, { backgroundColor: colors.card }, style]}
      accessibilityRole='button'
    >
      <Box
        marginRight={15}
        borderRadius={50}
        width={48}
        height={48}
        alignItems='center'
        justifyContent='center'
      >
        <Image
          source={
            item.iconUri
              ? { uri: item.iconUri }
              : require('@/assets/images/NotificationDemo.png')
          }
          style={styles.avatar}
        />
      </Box>

      <Box flex={1}>
        <Box
          flexDirection='row'
          justifyContent='space-between'
          marginBottom={6}
          alignItems='flex-start'
          gap={8}
        >
          <Text fontSize={16} fontWeight='bold' numberOfLines={1}>
            {item.title}
          </Text>
          <Text color={colors.textSecondary} numberOfLines={1}>
            {item.time}
          </Text>
        </Box>

        <Text fontSize={15} numberOfLines={2} style={styles.text}>
          {item.description}
        </Text>
      </Box>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 14,
    marginVertical: 5,
    alignItems: 'flex-start',
    minHeight: 96, 
    borderRadius: 16

  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 32,
  },
  text: {
    lineHeight: 16 * 1.55
  }
});
