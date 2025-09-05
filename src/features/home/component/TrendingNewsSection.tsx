import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import TrendingCard from '@/features/home/component/TrendingCard';
import { useTheme } from '@react-navigation/native';
import type { TrendingItemProps } from '@/features/home/types';
import { useTranslation } from 'react-i18next';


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
        <Text fontSize={18} fontWeight='semibold' color={colors.text}>
          {title}
        </Text>
        <Box
          onPress={onPressSeeAll}
          accessibilityRole='button'
          accessibilityLabel={`${title} — See all`}
          accessibilityHint='Opens the full list of trending news'
          hitSlop={8}
        >
          <Text fontSize={15} fontWeight='semibold' color={colors.primary}>
            {`${t('seeAll')}`}
          </Text>
        </Box>
      </Box>
      <Box>
        {data.map((item, idx) => (
          <Box key={item.id} marginBottom={idx === data.length - 1 ? 0 : 10}>
            <TrendingCard item={item} onPress={onPressItem} />
          </Box>
        ))}
      </Box>
    </Box>
  );
}
