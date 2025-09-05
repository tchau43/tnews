import { Box } from '@/components/common/Layout/Box';
import TrendingCard from '@/features/home/component/TrendingCard';
import React from 'react';
import type { TrendingItemProps } from '@/features/home/types';
import { trendingNews } from '@/features/home/api';
import { FlatList, StyleSheet } from 'react-native';

const TrendingScreen = ({ data = trendingNews }: TrendingItemProps) => {
  return (
    <Box marginTop={5} padding={16}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <TrendingCard item={item} rank />}
        ItemSeparatorComponent={() => <Box style={styles.separator} />}
        contentContainerStyle={styles.content}
      />
    </Box>
  );
};

export default TrendingScreen;

const styles = StyleSheet.create({
  content: {
    paddingBottom: 10,
  },
  separator: {
    height: 10,
  },
});
