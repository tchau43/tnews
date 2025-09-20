import SearchIcon from '@/assets/icons/svg/SearchIcon';
import { Box } from '@/components/common/Layout/Box';
import { EventCard } from '@/features/home/component/EventCard';
import { HeaderHome } from '@/features/home/component/HeaderHome';
import { RecentNewsSection } from '@/features/home/component/RecentNews';
import { TrendingNewsSection } from '@/features/home/component/TrendingNewsSection';
import { useRecentNews } from '@/features/home/hooks/useRecentNews';
import { useTrendingNews } from '@/features/home/hooks/useTrendingNews';
import type { INews } from '@/features/news/types/type';
import { useFirstPost } from '@/features/post/hooks/useGetPosts';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ScrollView,
  StyleSheet,
  TextInput,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@/components/common/Text/Text';
import { useAuth } from '@/features/auth/hooks/useAuth';

const HomeScreen = () => {
  const { user } = useAuth();
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const { colors } = useTheme();
  const { t } = useTranslation('home');
  const [query, setQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { 
    data: recentNews, 
    isLoading: isLoadingRecentNews, 
    refetch: refetchRecentNews 
  } = useRecentNews();
  
  const { 
    data: trendingNews, 
    isLoading: isLoadingTrendingNews, 
    refetch: refetchTrendingNews 
  } = useTrendingNews();
  
  const {
    data: firstPost,
    isLoading: isLoadingFirstPost,
    refetch: refetchFirstPost,
  } = useFirstPost();

  const isLoading =
    isLoadingRecentNews || isLoadingTrendingNews || isLoadingFirstPost;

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

      router.push(`/news/${item.id}`);
    },
    [router, user?.id],
  );

  const handleRetryAll = useCallback(async () => {
    try {
      await Promise.all([
        refetchFirstPost(),
        refetchRecentNews(),
        refetchTrendingNews(),
      ]);
    } catch (error) {
      console.error('Error retrying:', error);
    }
  }, [refetchFirstPost, refetchRecentNews, refetchTrendingNews]);

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([
        refetchFirstPost(),
        refetchRecentNews(),
        refetchTrendingNews(),
      ]);
    } catch (error) {
      console.error('Error refreshing:', error);
    } finally {
      setIsRefreshing(false);
    }
  }, [refetchFirstPost, refetchRecentNews, refetchTrendingNews]);

  const renderContent = () => {
    if (isLoading && !isRefreshing) {
      return (
        <Box flex={1} justifyContent='center'>
          <ActivityIndicator size='large' color={colors.primary} />
        </Box>
      );
    }

    if (!firstPost || !trendingNews || !recentNews) {
      return (
        <ScrollView
          contentContainerStyle={styles.errorContainer}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={onRefresh}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          }
        >
          <Box justifyContent='center' alignItems='center' flex={1}>
            <Text fontSize={FontSize.EXTRA_LARGE}>{t('serverError')}</Text>
            <Box
              onPress={handleRetryAll}
              paddingX={24}
              paddingY={8}
              backgroundColor={colors.primary}
              borderRadius={24}
              mt={10}
            >
              <Text color={colors.follow.text}>{t('retry')}</Text>
            </Box>
          </Box>
        </ScrollView>
      );
    }

    return (
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      >
        <EventCard
          id={firstPost.id}
          imageUrl={firstPost?.imageUrl ?? ''}
          updatedAt={firstPost?.updatedAt}
          source={firstPost?.source}
          content={firstPost?.content}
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
    );
  };

  return (
    <Box
      paddingX={24}
      paddingTop={top}
      backgroundColor={colors.surface}
      flex={1}
    >
      <HeaderHome />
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
            placeholderTextColor={colors.textSecondary}
            style={[styles.searchInput, { height: 52, color: colors.text }]}
            selectionColor={colors.text}
            onSubmitEditing={handleSearch}
          />
        </Box>
      </Box>

      {renderContent()}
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;