import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import TrendingCard from '@/features/home/component/TrendingCard';
import { useTheme } from '@react-navigation/native';
import type { TrendingItemProps } from '@/features/home/types';
import { useTranslation } from 'react-i18next';
import { FlatList } from 'react-native-gesture-handler';
import { FontSize } from '@/theme/fonts';

export function TrendingNewsSection({
  title = 'Trending News',
  data,
  onPressItem,
  onPressSeeAll,
}: TrendingItemProps) {
  const { colors } = useTheme();
  const { t } = useTranslation('home');
  return (
    <Box>
      <Box
        flexDirection='row'
        alignItems='center'
        justifyContent='space-between'
        marginY={18}
      >
        <Text
          fontSize={FontSize.LARGE}
          fontWeight='semibold'
          color={colors.text}
        >
          {title}
        </Text>
        <Box
          onPress={onPressSeeAll}
          accessibilityRole='button'
          accessibilityLabel={`${title} — See all`}
          accessibilityHint='Opens the full list of trending news'
          hitSlop={8}
        >
          <Text fontSize={FontSize.MEDIUM} fontWeight='semibold' color={colors.primary}>
            {t('seeAll')}
          </Text>
        </Box>
      </Box>
      <FlatList
        data={data}
        keyExtractor={item => item.id}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <TrendingCard item={item} onPress={onPressItem} index={index} />
        )}
        ListEmptyComponent={
          <Box alignItems='center' justifyContent='center' paddingY={20}>
            <Text fontSize={FontSize.MEDIUM} color={colors.textSecondary}>
              {t('noData')}
            </Text>
          </Box>
        }
      />
    </Box>
  );
}
