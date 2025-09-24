import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { HighlightedTitle } from '@/features/explore/components/HighlightedTitle';
import { BookmarkCardItem } from '@/features/saved/types';
import { BorderRadius } from '@/theme/borderRadius';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Image } from 'react-native';
import { HighlightedText } from './HighlightedText';
import { FontSize } from '@/theme/fonts';

const NewsCard = ({
  data,
  searchText,
}: {
  data: BookmarkCardItem;
  searchText?: string;
}) => {
  const { colors } = useTheme();
  const { t } = useTranslation('explore');

  const {
    id,
    imageUrl,
    title,
    authorName,
    readMins,
    source,
    sourceUrl,
    createdAt,
  } = data;

  return (
    <Box
      flexDirection='row'
      gap={14}
      alignItems='center'
      justifyContent='space-between'
      padding={12}
      backgroundColor={colors.background}
      borderRadius={12}
    >
      <Image
        source={{
          uri: imageUrl,
        }}
        style={{
          width: 80,
          height: 80,
          borderRadius: BorderRadius.MEDIUM,
        }}
      />

      <Box flex={1}>
        <HighlightedText
          text={title}
          searchText={searchText}
          fontWeight='medium'
        />
        <Box flexDirection='row' alignItems='center' marginTop={6}>
          <HighlightedText
            text={`${t('by')} ${authorName} • `}
            searchText={searchText}
            numberOfLines={1}
            fontSize={FontSize.SMALL}
            color={colors.textSecondary}
            style={{ flexShrink: 1, marginRight: 4 }}
          />

          <Text fontSize={12} color={colors.textSecondary}>
            {t('minsRead', { count: readMins })}
          </Text>
        </Box>
      </Box>
    </Box>
  );
};

export default NewsCard;
