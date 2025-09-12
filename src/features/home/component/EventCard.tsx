import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { router } from 'expo-router';
import React from 'react';
import { ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';
import type { EventCardItem } from '../types';

type Props = EventCardItem & {
  onPress?: (id: string) => void;
};

export const EventCard: React.FC<Props> = ({
  imageUrl,
  category,
  title,
  timeText,
  readTimeText,
}) => {
  const { colors } = useTheme();

  const onPressCard = (id: string) => {
    router.push(`/news/${id}`);
  };

  return (
    <Box paddingX={24}>
      <TouchableOpacity
        activeOpacity={0.85}
        accessibilityRole='button'
        accessibilityLabel={title}
        onPress={() => onPressCard('123')}
        style={styles.card}
      >
        <Box borderRadius={16} overflow='hidden'>
          <ImageBackground
            source={{ uri: imageUrl }}
            style={styles.image}
            resizeMode='cover'
          >
            <Box p={14} gap={8} flex={1}>
              <Box
                alignSelf='flex-start'
                position='absolute'
                top={20}
                left={10}
                px={10}
                py={6}
                borderRadius={15}
                backgroundColor='rgba(255, 255, 255, 0.32)'
              >
                <Text
                  fontSize={12}
                  fontWeight='semibold'
                  color={colors.onPrimary}
                >
                  {category}
                </Text>
              </Box>
              <Text
                numberOfLines={2}
                fontSize={16}
                fontWeight='bold'
                color={colors.onPrimary}
                style={styles.title}
              >
                {title}
              </Text>
              <Box mt={2} flexDirection='row' alignItems='center' gap={8}>
                <Text fontSize={12} color={colors.timeText}>
                  {timeText}
                </Text>
                <Box
                  width={4}
                  height={4}
                  borderRadius={2}
                  backgroundColor={colors.timeText}
                />
                <Text fontSize={12} color={colors.timeText}>
                  {readTimeText}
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
  card: {
    width: '100%',
  },
  image: {
    height: 200,
    width: '100%',
    justifyContent: 'flex-end',
  },
  title: {
    paddingTop: 100,
    lineHeight: 22,
  },
});
