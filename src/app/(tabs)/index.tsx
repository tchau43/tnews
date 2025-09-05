import React, { useState } from 'react';
import { StyleSheet, ScrollView, TextInput } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HeaderHome } from '@/features/home/component/HeaderHome';
import { HomeTopic } from '@/features/home/component/HomeTopic';
import { EventCard } from '@/features/home/component/EventCard';
import { RecentNewsSection } from '@/features/home/component/RecentNews';
import { TrendingNewsSection } from '@/features/home/component/TrendingNewsSection';
import { useTheme } from '@react-navigation/native';
import {
  categories,
  featuredEvent,
  recentNews,
  trendingNews,
} from '@/features/home/api';
import IconSearch from '@/assets/icons/IconSearch';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

const HomeScreen = () => {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const [selected, setSelected] = useState('all');
  const { colors } = useTheme();
  const { t } = useTranslation('home');

  return (
    <Box paddingTop={top} paddingX={16} backgroundColor={colors.background}>
      <HeaderHome
        name='Polina Shemanova'
        greeting={t('greetings')}
        hasNotification
        onPressNotification={() => router.push('/notification')}
      />
      <Box
        flexDirection='row'
        alignItems='center'
        backgroundColor={colors.card}
        borderRadius={24}
        paddingX={16}
        height={52}
        marginY={10}
      >
        <IconSearch color={colors.textSecondary} width={18} height={18} />
        <TextInput
          placeholder={'search'}
          placeholderTextColor={colors.textSecondary}
          style={[styles.searchInput, { color: colors.text }]}
        />
      </Box>
      <HomeTopic
        data={categories}
        selectedId={selected}
        onChange={setSelected}
      />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <EventCard
          imageUrl={featuredEvent.imageUrl}
          category={featuredEvent.category}
          title={featuredEvent.title}
          timeText={featuredEvent.timeText}
          readTimeText={featuredEvent.readTimeText}
        />
        <RecentNewsSection
          data={recentNews}
          title={t('recentNews')}
          onPressItem={item => router.push(`/news/${item.id}`)}
          onPressSeeAll={() => router.push('/recent_news')}
        />
        <TrendingNewsSection
          data={trendingNews}
          title={t('trendingNews')}
          onPressItem={item => router.push(`/news/${item.id}`)}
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
