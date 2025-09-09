import { Box } from '@/components/common/Layout/Box';
import React from 'react';
import { recentNews } from '@/features/home/api';
import { RecentNewsSection } from '@/features/home/component/RecentNews';
import { Header } from '@/components/common/Header/HeaderBar';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const RecentNewsScreen = () => {
  const { t } = useTranslation('home');
  const { top } = useSafeAreaInsets();
  return (
    <Box paddingTop={top} flex={1}>
      <Header title={t('recentNews')} showMore={false} />
      <Box marginTop={28} flex={1}>
        <RecentNewsSection data={recentNews} />
      </Box>
    </Box>
  );
};

export default RecentNewsScreen;
