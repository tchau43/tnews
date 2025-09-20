import React, { memo, useCallback } from 'react';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import type { ViewStyle } from 'react-native';
import type { INews } from '@/features/news/types/type';
import { FontSize } from '@/theme/fonts';
import { useTimeAgo } from '../hooks/useTimeAgo';

type Props = {
  item: INews;
  onPress?: (item: INews) => void;
  style?: ViewStyle;
};

export const RecentNewsCard = memo(function RecentNewsCard({
  item,
  onPress,
  style,
}: Props) {
  const { colors } = useTheme();
  const handlePress = useCallback(() => onPress?.(item), [onPress, item]);
  const timeAgo = useTimeAgo();

  return (
    <Box
      backgroundColor={colors.background}
      padding={10}
      paddingY={12}
      borderRadius={10}
      style={style}
      marginBottom={16}
    >
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.85}
        accessibilityRole='button'
        style={styles.item}
      >
        <Image
          source={{ uri: item.imageUrl }}
          style={styles.thumb}
          accessibilityLabel={item.content}
        />

        <Box flex={1} justifyContent='center'>
          <Text
            numberOfLines={2}
            fontSize={FontSize.MEDIUM}
            fontWeight='semibold'
            style={styles.title}
          >
            {item.content.trim()}
          </Text>

          <Box flexDirection='row' alignItems='center'>
            <Text fontSize={FontSize.SMALL} color={colors.textSecondary}>
              {timeAgo(item.updatedAt)}
            </Text>
            {item.source ? (
              <>
                <Box
                  width={4}
                  height={4}
                  borderRadius={2}
                  backgroundColor={colors.textSecondary}
                  mx={6}
                />
                <Text fontSize={FontSize.SMALL} color={colors.textSecondary}>
                  {item.source}
                </Text>
              </>
            ) : null}
          </Box>
        </Box>
      </TouchableOpacity>
    </Box>
  );
});

const styles = StyleSheet.create({
  item: { flexDirection: 'row', gap: 12 },
  thumb: { width: 80, height: 80, borderRadius: 10 },
  title: { marginBottom: 8 },
});
