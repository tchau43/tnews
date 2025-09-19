import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import type { INews } from '@/features/news/types/type';
import { BorderRadius } from '@/theme/borderRadius';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, TouchableOpacity } from 'react-native';
import { HighlightedTitle } from './HighlightedTitle';
import { FontSize } from '@/theme/fonts';

const NewsCard = ({
  news,
  searchText,
}: {
  news: INews;
  searchText?: string;
}) => {
  const router = useRouter();
  const { colors: themeColors } = useTheme();
  const { t } = useTranslation('explore');

  const handleNavigatePostDetail = useCallback(() => {
    router.push(`/news/${news.id}`);
  }, [news.id]);

  return (
    <TouchableOpacity onPress={handleNavigatePostDetail}>
      <Box
        flexDirection='row'
        gap={14}
        alignItems='flex-start'
        justifyContent='space-between'
        padding={12}
        backgroundColor={themeColors.background}
        borderRadius={12}
      >
        <Image
          source={{
            uri: news.imageUrl,
          }}
          style={{
            width: 80,
            height: 80,
            borderRadius: BorderRadius.MEDIUM,
          }}
        />

        <Box flex={1}>
          <HighlightedTitle
            title={news.content.trim()}
            searchText={searchText}
          />
          <Box flexDirection='row' alignItems='center' marginTop={6}>
            <Text
              fontSize={FontSize.SMALL}
              color={themeColors.textSecondary}
              numberOfLines={1}
              ellipsizeMode='tail'
              style={{ flexShrink: 1, marginRight: 4 }}
            >
              {`${t('by')} ${news.author}`}
            </Text>

            <Text fontSize={FontSize.SMALL} color={themeColors.textSecondary}>
              {`• ${news.source}`}
            </Text>
          </Box>
        </Box>
      </Box>
    </TouchableOpacity>
  );
};

export default NewsCard;
