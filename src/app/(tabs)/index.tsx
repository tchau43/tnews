import SearchIcon from '@/assets/icons/svg/SearchIcon';
import { Box } from '@/components/common/Layout/Box';
import {
  categories,
  featuredEvent,
  recentNews,
  trendingNews,
} from '@/features/home/api';
import { EventCard } from '@/features/home/component/EventCard';
import { HeaderHome } from '@/features/home/component/HeaderHome';
import { HomeTopic } from '@/features/home/component/HomeTopic';
import { RecentNewsSection } from '@/features/home/component/RecentNews';
import { TrendingNewsSection } from '@/features/home/component/TrendingNewsSection';
import { useRecentNews } from '@/features/home/hooks/useRecentNews';
import { useTrendingNews } from '@/features/home/hooks/useTrendingNews';
import type { INews } from '@/features/news/types/type';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
// import { default as React, default as React, useState } from 'react';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const HomeScreen = () => {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const [selected, setSelected] = useState('all');
  const { colors } = useTheme();
  const { t } = useTranslation('home');
  const [query, setQuery] = useState('');

  const { data: recentNews, isSuccess: isSucessRecentNews } = useRecentNews();
  const { data: trendingNews, isSuccess: isSucessTrendingNews } =
    useTrendingNews();

  const handleSearch = useCallback(() => {
    const q = query.trim();

    if (!q) return;

    router.push({
      pathname: '/explore/search',
      params: {
        searchText: q,
      },
    });
  }, [query, router]);

  const handleNavigatePostDetail = useCallback(
    (item: INews) => {
      if (!item?.id) return;

      router.push(`/news/${item.id}`);
    },
    [router],
  );

  return (
    <Box paddingTop={top} backgroundColor={colors.surface} flex={1}>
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
          // height={52}
          marginY={10}
        >
          <SearchIcon color={colors.textSecondary} size={18} />
          <TextInput
            value={query}
            onChangeText={text => setQuery(text)}
            placeholder={t('search')}
            placeholderTextColor={colors.textSecondary}
            style={[styles.searchInput, { height: 52, color: colors.text }]}
            onSubmitEditing={handleSearch}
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
            onPressItem={handleNavigatePostDetail}
            onPressSeeAll={() => router.push('/recent_news')}
            scrollEnable={false}
          />
        )}
        {isSucessTrendingNews && (
          <TrendingNewsSection
            data={trendingNews.slice(0, 3)}
            title={t('trendingNews')}
            onPressItem={handleNavigatePostDetail}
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
