import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BorderRadius } from '@/theme/borderRadius';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Image } from 'react-native';
import type { INews } from '../types/index';
import { HighlightedTitle } from './HighlightedTitle';

const NewsCard = ({
  news,
  searchText,
}: {
  news: INews;
  searchText?: string;
}) => {
  const { colors: themeColors } = useTheme();
  const { t } = useTranslation('saved');

  const { authorName, imageUrl, readMins, title } = news;

  return (
    <Box
      flexDirection='row'
      gap={14}
      alignItems='center'
      justifyContent='space-between'
      padding={12}
      backgroundColor={themeColors.background}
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
        <HighlightedTitle title={title} searchText={searchText} />
        <Box flexDirection='row' alignItems='center' marginTop={6}>
          <Text
            fontSize={12}
            color={themeColors.textSecondary}
            numberOfLines={1}
            ellipsizeMode='tail'
            style={{ flexShrink: 1, marginRight: 4 }}
          >
            {`${t('by')} ${authorName} • `}
          </Text>

          <Text fontSize={12} color={themeColors.textSecondary}>
            {t('minsRead_other', { count: readMins })}
          </Text>
        </Box>
      </Box>
    </Box>
  );
};

export default NewsCard;
