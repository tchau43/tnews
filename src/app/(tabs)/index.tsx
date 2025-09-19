import SearchIcon from '@/assets/icons/svg/SearchIcon';
import { Box } from '@/components/common/Layout/Box';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { categories, featuredEvent } from '@/features/home/api';
import { EventCard } from '@/features/home/component/EventCard';
import { HeaderHome } from '@/features/home/component/HeaderHome';
import { HomeTopic } from '@/features/home/component/HomeTopic';
import { RecentNewsSection } from '@/features/home/component/RecentNews';
import { TrendingNewsSection } from '@/features/home/component/TrendingNewsSection';
import { useRecentNews } from '@/features/home/hooks/useRecentNews';
import { useTrendingNews } from '@/features/home/hooks/useTrendingNews';
import type { INews } from '@/features/news/types/type';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const HomeScreen = () => {
  const { user } = useAuth();
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const [selected, setSelected] = useState('all');
  const { colors } = useTheme();
  const { t } = useTranslation('home');
  const [query, setQuery] = useState('');

  const { data: recentNews } = useRecentNews();
  const { data: trendingNews } = useTrendingNews();
  const dataEventNewsCart = trendingNews?.slice(0, 1)[0];
  console.log('🚀 ~ HomeScreen ~ dataEventNewsCart:', dataEventNewsCart);
  // console.log('🚀 ~ HomeScreen ~ recentNews:', recentNews);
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

  // bên trong component (đảm bảo đã có const { user } = useAuth();)
  const handleNavigatePostDetail = useCallback(
    (item: INews) => {
      if (!item?.id) return;
      console.log('🚀 ~ HomeScreen ~ item?.id:', item?.id);

      router.push(`/news/${item.id}`);
    },
    [router, user?.id],
  );

  return (
    <Box
      paddingX={24}
      paddingTop={top}
      backgroundColor={colors.surface}
      flex={1}
    >
      <HeaderHome
        name='Polina Shemanova'
        greeting={t('greetings')}
        hasNotification
        onPressNotification={() => router.push('/notification')}
      />
      <Box>
        <Box
          flexDirection='row'
          alignItems='center'
          backgroundColor={colors.card}
          borderRadius={24}
          paddingX={16}
          marginY={10}
        >
          <SearchIcon color={colors.textSecondary} size={18} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={t('search')}
            placeholderTextColor={colors.text}
            style={[styles.searchInput, { height: 52, color: colors.text }]}
            selectionColor={colors.text}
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
          imageUrl={dataEventNewsCart?.imageUrl || ''}
          category={featuredEvent.category}
          title={dataEventNewsCart?.content || ''}
          timeText={featuredEvent.timeText}
          readTimeText={featuredEvent.readTimeText}
        />
        <RecentNewsSection
          data={recentNews?.slice(0, 3) || []}
          title={t('recentNews')}
          onPressItem={handleNavigatePostDetail}
          onPressSeeAll={() => router.push('/news/recent_news')}
          scrollEnable={false}
        />
        <TrendingNewsSection
          data={trendingNews?.slice(0, 3) || []}
          title={t('trendingNews')}
          onPressItem={handleNavigatePostDetail}
          onPressSeeAll={() => router.push('/news/trending')}
        />
      </ScrollView>
    </Box>
  );
};

const styles = StyleSheet.create({
  searchInput: {
    flex: 1,
    fontSize: FontSize.LARGE,
    paddingVertical: 0,
    marginLeft: 8,
  },
  scrollContainer: {
    gap: 12,
  },
});

export default HomeScreen;
