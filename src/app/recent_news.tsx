import { Box } from '@/components/common/Layout/Box';
import React from 'react';
import { recentNews } from '@/features/home/api';
import { RecentNewsSection } from '@/features/home/component/RecentNews';
import { useRouter } from 'expo-router';
import { Header } from '@/components/common/Header/HeaderBar';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const RecentNewsScreen = () => {
  const router = useRouter();
  const { t } = useTranslation('home');
  const { top } = useSafeAreaInsets();
  return (
    <Box paddingTop={top} flex={1}>
      <Header title={t('recentNews')} showMore={false} />
      <RecentNewsSection
        data={recentNews}
        onPressSeeAll={() => router.push('/recent_news')}
      />
    </Box>
  );
};

export default RecentNewsScreen;
