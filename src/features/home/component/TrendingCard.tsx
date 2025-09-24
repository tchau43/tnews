import React from 'react';
import { Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { withOpacity } from '@/utils/colors';
import type { INews } from '@/features/news/types/type';
import { FontSize } from '@/theme/fonts';
import { useTimeAgo } from '../hooks/useTimeAgo';

type Props = {
  item: INews;
  onPress?: (item: INews) => void;
  rank?: boolean;
  index: number;
};

const TrendingCard: React.FC<Props> = ({ item, onPress, rank, index }) => {
  const { colors } = useTheme();
  let backgroundColor = colors.background;
  const timeAgo = useTimeAgo();
  if (rank) {
    if (index === 0) {
      backgroundColor = colors.rank1Bg;
    } else if (index === 1) {
      backgroundColor = withOpacity(colors.rank1Bg, 0.3);
    }
  }

  let textColor = colors.rankPrimary;
  if (rank) {
    if (index === 0) {
      textColor = colors.rank1;
    } else if (index === 1) {
      textColor = colors.rank2;
    }
  }

  return (
    <Box marginBottom={16}>
      <TouchableOpacity activeOpacity={0.9} onPress={() => onPress?.(item)}>
        <Box
          flexDirection='row'
          backgroundColor={backgroundColor}
          borderRadius={20}
          alignItems='stretch'
          gap={10}
          paddingY={8}
          paddingX={8}
        >
          <Box
            width={42}
            borderRadius={12}
            paddingTop={12}
            alignItems='center'
            justifyContent='flex-start'
          >
            <Text fontSize={FontSize.TITLE} fontWeight='bold' color={textColor}>
              {(index + 1).toString().padStart(2, '0')}
            </Text>
          </Box>

          <Box flex={1} padding={12}>
            <Box
              flexDirection='row'
              alignItems='center'
              marginBottom={6}
              gap={8}
            >
              <Box width={20} height={20} borderRadius={10} overflow='hidden'>
                <Image
                  source={
                    item.authorUrl
                      ? { uri: item.authorUrl }
                      : require('@/assets/images/Avatars.png')
                  }
                  style={styles.imageContainer}
                />
              </Box>
              <Text
                fontSize={FontSize.SMALL}
                fontWeight='semibold'
                color={colors.textSecondary}
              >
                {item.author}
              </Text>
            </Box>

            <Box marginBottom={8}>
              <Text
                numberOfLines={2}
                fontSize={FontSize.LARGE}
                fontWeight='bold'
              >
                {item.content.trim()}
              </Text>
            </Box>

            <Box flexDirection='row' alignItems='center'>
              <Text fontSize={FontSize.SMALL} color={colors.textSecondary}>
                {timeAgo(item.updatedAt)}
              </Text>
              <Box
                width={4}
                height={4}
                borderRadius={10}
                backgroundColor={colors.textSecondary}
                marginX={6}
              />
              <Text fontSize={FontSize.SMALL} color={colors.textSecondary}>
                {item.source}
              </Text>
            </Box>
          </Box>
        </Box>
      </TouchableOpacity>
    </Box>
  );
};

export default TrendingCard;

const styles = StyleSheet.create({
  imageContainer: {
    flex: 1,
    width: 20,
    height: 20,
  },
});
