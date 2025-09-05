import { Box } from '@/components/common/Layout/Box';
import TrendingCard from '@/features/home/component/TrendingCard';
import React from 'react';
import type { TrendingItemProps } from '@/features/home/types';
import { trendingNews } from '@/features/home/api';

const TrendingScreen = ({ data = trendingNews }: TrendingItemProps) => {
  return (
    <Box marginTop={5} padding={16}>
      {data.map((item, idx) => (
        <Box key={item.id} marginBottom={idx === data.length - 1 ? 0 : 10}>
          <TrendingCard item={item} rank />
        </Box>
      ))}
    </Box>
  );
};

export default TrendingScreen;
