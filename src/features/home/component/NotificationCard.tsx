import React, { memo, useCallback, useMemo } from 'react';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import type { ViewStyle, StyleProp } from 'react-native';
import type { NotificationItem } from '../types';
import { FontSize } from '@/theme/fonts';

type Props = {
  item: NotificationItem;
  onPress?: (item: NotificationItem) => void;
  style?: StyleProp<ViewStyle>;
  mode: 'internal' | 'external';
};

export const NotificationItemCard = memo(function NotificationItemCard({
  item,
  onPress,
  style,
  mode,
}: Props) {
  const { colors } = useTheme();

  const styles = useMemo(() => createStyles(colors, mode), [colors, mode]);

  const handlePress = useCallback(() => {
    onPress?.(item);
  }, [onPress, item]);

  const isUnread = mode === 'internal' && item.read === false;

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.7}
      style={[
        styles.card,
        isUnread ? styles.cardUnread : styles.cardRead,
        style,
      ]}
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
          <Text fontSize={FontSize.LARGE} fontWeight='bold' numberOfLines={1}>
            {item.title}
          </Text>
          <Text fontSize={FontSize.SMALL} color={colors.textSecondary} numberOfLines={1}>
            {item.time}
          </Text>
        </Box>

        <Text fontSize={FontSize.MEDIUM} numberOfLines={2} style={styles.text} color={colors.textSecondary}>
          {item.description}
        </Text>
        {isUnread && (
          <Box
            backgroundColor={colors.unreadNotification.dot}
            height={8}
            width={8}
            position='absolute'
            top={-8}
            right={-2}
            borderRadius={10}
          />
        )}
      </Box>
    </TouchableOpacity>
  );
});

const createStyles = (colors: ColorType, mode: 'internal' | 'external') =>
  StyleSheet.create({
    card: {
      flexDirection: 'row',
      paddingVertical: 16,
      paddingHorizontal: 14,
      marginVertical: 5,
      alignItems: 'flex-start',
      minHeight: 96,
      borderRadius: 16,
      borderWidth: 1,
    },
    avatar: {
      width: 48,
      height: 48,
      borderRadius: 32,
    },
    text: {
      lineHeight: 16 * 1.55,
    },
    cardUnread: {
      backgroundColor: colors.unreadNotification.bgColor,
      borderColor: colors.unreadNotification.border,
    },
    cardRead: {
      backgroundColor: colors.card,
      borderColor: mode === 'internal' ? colors.borderCard : colors.transparent,
    },
  });
