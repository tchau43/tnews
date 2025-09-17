import { Header } from '@/components/common/Header/Header';
import { Box } from '@/components/common/Layout/Box';
import TrendingCard from '@/features/home/component/TrendingCard';
import { useTrendingNews } from '@/features/home/hooks/useTrendingNews';
import { useTheme } from '@react-navigation/native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TrendingScreen = () => {
  const { t } = useTranslation('home');
  const { top } = useSafeAreaInsets();
  const { colors } = useTheme();

  const { data: trendingNews } = useTrendingNews();

  return (
    <Box flex={1} backgroundColor={colors.surface}>
      <Header title={t('trendingNews')} />
      <FlatList
        data={trendingNews ?? []}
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
    paddingHorizontal: 24,
  },
});
