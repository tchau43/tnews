import { Box } from '@/components/common/Layout/Box';
import React from 'react';
import { recentNews } from '@/features/home/api';
import { RecentNewsSection } from '@/features/home/component/RecentNews';

const RecentNewsScreen = () => {
  return (
    <Box marginTop={5} padding={16}>
      <RecentNewsSection data={recentNews} onPressSeeAll={() => router.push('/recentNews')}/>
    </Box>
  );
};

export default RecentNewsScreen;