import { Box } from '@/components/common/Layout/Box';
import React from 'react';
import { recentNews } from '@/features/home/api';
import { RecentNewsSection } from '@/features/home/component/RecentNews';
import { useRouter } from 'expo-router';

const RecentNewsScreen = () => {
  const router = useRouter();
  return (
    <Box marginTop={5} padding={16}>
      <RecentNewsSection
        data={recentNews}
        onPressSeeAll={() => router.push('/recent_news')}
      />
    </Box>
  );
};

export default RecentNewsScreen;
