import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BookmarkCardItem } from '@/features/saved/types';
import { BorderRadius } from '@/theme/borderRadius';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Image } from 'react-native';
import { HighlightedTitle } from './HighlightedTitle';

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
        <HighlightedTitle title={title} searchText={searchText} />
        <Box flexDirection='row' alignItems='center' marginTop={6}>
          <Text
            fontSize={12}
            color={colors.textSecondary}
            numberOfLines={1}
            ellipsizeMode='tail'
            style={{ flexShrink: 1, marginRight: 4 }}
          >
            {`${t('by')} ${authorName} • `}
          </Text>

          <Text fontSize={12} color={colors.textSecondary}>
            {t('minsRead_other', { count: readMins })}
          </Text>
        </Box>
      </Box>
    </Box>
  );
};

export default NewsCard;
