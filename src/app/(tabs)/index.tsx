import React, { useEffect } from 'react';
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
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { testAPIManager } from '@/features/home/api/testAPi';

const HomeScreen = () => {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const [selected, setSelected] = useState('all');
  const { colors } = useTheme();
  const { t } = useTranslation('home');

  useEffect(() => {
    testAPIManager();
  }, []);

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
          height={52}
          marginY={10}
        >
          <SearchIcon color={colors.textSecondary} size={18} />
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
        <RecentNewsSection
          data={recentNews.slice(0, 3)}
          title={t('recentNews')}
          onPressSeeAll={() => router.push('/recent_news')}
          scrollEnable={false}
        />
        <TrendingNewsSection
          data={trendingNews.slice(0, 3)}
          title={t('trendingNews')}
          onPressSeeAll={() => router.push('/trending')}
        />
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
