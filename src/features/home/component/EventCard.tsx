import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { router } from 'expo-router';
import React from 'react';
import { ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';
import type { Post } from '../types';
import { useTimeAgo } from '../hooks/useTimeAgo';

type Props = Post & {
  onPress?: (id: string) => void;
};

export const EventCard: React.FC<Props> = ({
  content,
  imageUrl = '',
  updatedAt,
  source,
}) => {
  console.log('🚀 ~ EventCard ~ imageUrl:', imageUrl);
  const { colors } = useTheme();
  const timeAgo = useTimeAgo();
  const onPressCard = (id: string) => {
    router.push(`/news/${id}`);
  };

  return (
    <Box>
      <TouchableOpacity
        activeOpacity={0.85}
        accessibilityRole='button'
        accessibilityLabel={content}
        onPress={() => onPressCard('0b2bc0e3-957b-44fd-9822-94f2813c8297')}
      >
        <Box borderRadius={16} overflow='hidden'>
          <ImageBackground
            source={{ uri: imageUrl }}
            style={styles.image}
            resizeMode='cover'
          >
            <Box p={14} gap={8} flex={1} paddingY={10} maxHeight={200}>
              <Box flex={1} justifyContent='flex-end'>
                <Text
                  numberOfLines={2}
                  fontSize={16}
                  fontWeight='bold'
                  color={colors.onPrimary}
                  style={styles.title}
                >
                  {content}
                </Text>
              </Box>
              <Box flexDirection='row' alignItems='center' gap={8}>
                <Text fontSize={12} color={colors.onPrimary}>
                  {timeAgo(updatedAt)}
                </Text>
                <Box
                  width={4}
                  height={4}
                  borderRadius={2}
                  backgroundColor={colors.timeText}
                />
                <Text fontSize={12} color={colors.onPrimary}>
                  {source}
                </Text>
              </Box>
            </Box>
          </ImageBackground>
        </Box>
      </TouchableOpacity>
    </Box>
  );
};

const styles = StyleSheet.create({
  image: {
    height: 200,
    width: '100%',
    justifyContent: 'flex-end',
  },
  title: {
    lineHeight: 22,
  },
});
