import { Header } from '@/components/common/Header/HeaderBar';
import { Box } from '@/components/common/Layout/Box';
import { trendingNews } from '@/features/home/api';
import TrendingCard from '@/features/home/component/TrendingCard';
import { useTrendingNews } from '@/features/home/hooks/useTrendingNews';
import type { TrendingItemProps } from '@/features/home/types';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TrendingScreen = ({ data = trendingNews }: TrendingItemProps) => {
  const { t } = useTranslation('home');
  const { top } = useSafeAreaInsets();
  const { colors } = useTheme();

  const { data: trendingNews, isPending } = useTrendingNews();

  return (
    <Box paddingTop={top} flex={1} backgroundColor={colors.surface}>
      <Header title={t('trendingNews')} />
      <FlatList
        data={trendingNews}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item, index }) => (
          <TrendingCard item={item} rank index={index} />
        )}
        contentContainerStyle={styles.content}
      />
    </Box>
  );
};

export default TrendingScreen;

const styles = StyleSheet.create({
  content: {
    paddingBottom: 10,
    marginTop: 28,
  },
  separator: {
    height: 10,
  },
});
