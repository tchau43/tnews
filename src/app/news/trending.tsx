import { Header } from '@/components/common/Header/Header';
import { Box } from '@/components/common/Layout/Box';
import TrendingCard from '@/features/home/component/TrendingCard';
import { useTrendingNews } from '@/features/home/hooks/useTrendingNews';
import { INews } from '@/features/news/types/type';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TrendingScreen = () => {
  const { t } = useTranslation('home');
  const { top } = useSafeAreaInsets();
  const { colors } = useTheme();
  const router = useRouter();

  const { data: trendingNews } = useTrendingNews();

  const handleNavigatePostDetail = useCallback(
    (id: string) => {
      if (!id) return;

      router.push(`/news/${id}`);
    },
    [router],
  );

  return (
    <Box flex={1} backgroundColor={colors.surface}>
      <Header title={t('trendingNews')} />
      <FlatList
        data={trendingNews ?? []}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item, index }) => (
          <TrendingCard
            item={item}
            rank
            index={index}
            onPress={item => handleNavigatePostDetail(item.id)}
          />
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
