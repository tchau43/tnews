import { Box } from '@/components/common/Layout/Box';
import TrendingCard from '@/features/home/component/TrendingCard';
import React from 'react';
import type { TrendingItemProps } from '@/features/home/types';
import { trendingNews } from '@/features/home/api';
import { FlatList, StyleSheet } from 'react-native';
import { Header } from '@/components/common/Header/HeaderBar';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TrendingScreen = ({ data = trendingNews }: TrendingItemProps) => {
  const { t } = useTranslation('home');
  const { top } = useSafeAreaInsets();
  return (
    <Box paddingTop={top} flex={1}>
      <Header title={t('trendingNews')} showMore={false} />
      <FlatList
        data={data}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item,index }) => <TrendingCard item={item} rank index={index} />}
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
