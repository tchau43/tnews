import React, { useEffect, useState } from 'react';
import { StyleSheet, ScrollView, TextInput } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HeaderHome } from '@/features/home/component/HeaderHome';
import { HomeTopic } from '@/features/home/component/HomeTopic';
import { EventCard } from '@/features/home/component/EventCard';
import { RecentNewsSection } from '@/features/home/component/RecentNews';
import { TrendingNewsSection } from '@/features/home/component/TrendingNewsSection';
import { useTheme } from '@react-navigation/native';
import { categories, featuredEvent, trendingNews } from '@/features/home/api';
import IconSearch from '@/assets/icons/IconSearch';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useRecentNews } from '@/features/home/hooks/useRecentNews';
import { useTrendingNews } from '@/features/home/hooks/useTrendingNews';

const HomeScreen = () => {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const [selected, setSelected] = useState('all');
  const { colors } = useTheme();
  const { t } = useTranslation('home');

  // useEffect(() => {
  //   router.replace('/setup_account')
  // }, [])

  const { data: recentNews, isSuccess: isSucessRecentNews } = useRecentNews();
  const { data: trendingNews, isSuccess: isSucessTrendingNews } =
    useTrendingNews();

  return (
    <Box paddingTop={top} backgroundColor={colors.background} flex={1}>
      <HeaderHome
        name='Polina Shemanova'
        greeting={t('greetings')}
        hasNotification
        onPressNotification={() => router.push('/notification')}
      />
      <Box paddingX={24}>
        <Box
          flexDirection='row'
          alignItems='center'
          backgroundColor={colors.card}
          borderRadius={24}
          paddingX={16}
          height={52}
          marginY={10}
        >
          <IconSearch color={colors.textSecondary} size={18} />
          <TextInput
            placeholder={t('search')}
            placeholderTextColor={colors.textSecondary}
            style={[styles.searchInput, { color: colors.text }]}
          />
        </Box>
        <HomeTopic
          data={categories}
          selectedId={selected}
          onChange={setSelected}
        />
      </Box>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <EventCard
          imageUrl={featuredEvent.imageUrl}
          category={featuredEvent.category}
          title={featuredEvent.title}
          timeText={featuredEvent.timeText}
          readTimeText={featuredEvent.readTimeText}
        />
        {isSucessRecentNews && recentNews && (
          <RecentNewsSection
            data={recentNews.slice(0, 3)}
            title={t('recentNews')}
            onPressSeeAll={() => router.push('/recent_news')}
            scrollEnable={false}
          />
        )}
        {isSucessTrendingNews && (
          <TrendingNewsSection
            data={trendingNews.slice(0, 3)}
            title={t('trendingNews')}
            onPressSeeAll={() => router.push('/trending')}
          />
        )}
      </ScrollView>
    </Box>
  );
};

const styles = StyleSheet.create({
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 0,
    marginLeft: 8,
  },
  scrollContainer: {
    gap: 12,
  },
});

export default HomeScreen;
