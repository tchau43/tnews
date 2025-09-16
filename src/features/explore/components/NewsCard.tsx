import React, { useCallback } from 'react';
import { Image, TouchableOpacity } from 'react-native';
import { HighlightedTitle } from './HighlightedTitle';
import { Box } from '@/components/common/Layout/Box';
import { BorderRadius } from '@/theme/borderRadius';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import type { INews } from '@/features/news/types/type';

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
          <HighlightedTitle title={news.content} searchText={searchText} />
          <Box flexDirection='row' alignItems='center' marginTop={6}>
            <Text
              fontSize={12}
              color={themeColors.textSecondary}
              numberOfLines={1}
              ellipsizeMode='tail'
              style={{ flexShrink: 1, marginRight: 4 }}
            >
              {`${t('by')} ${news.author} • `}
            </Text>

            <Text fontSize={12} color={themeColors.textSecondary}>
              {/* {news.content} mins read */}
            </Text>
          </Box>
        </Box>
      </Box>
    </TouchableOpacity>
  );
};

export default NewsCard;
