import { Box } from '@/components/common/Layout/Box';
import React from 'react';
import { recentNews } from '@/features/home/api';
import { RecentNewsSection } from '@/features/home/component/RecentNews';
import { useRouter } from 'expo-router';
import { Header } from '@/components/header/Header';
import { useTranslation } from 'react-i18next';

const RecentNewsScreen = () => {
  const router = useRouter();
  const { t } = useTranslation('home');
  return (
    <Box marginTop={5} padding={16}>
      <Header title={t('recentNews')} onBack={() => router.back()} />
      <RecentNewsSection
        data={recentNews}
        onPressSeeAll={() => router.push('/recent_news')}
      />
    </Box>
  );
};

export default RecentNewsScreen;
