import React from 'react';
import { FlatList, ActivityIndicator } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import TopicItem from '@/features/topics/components/TopicItem';
import { useGetTopics } from '@/features/topics/hooks/useGetTopics';
import { colors } from '@/theme/colors';

export default function Topics() {
  const { data: topicsData, isLoading, refetch } = useGetTopics();

  return (
    <Box flex={1} bgColor={colors.greyscale[25]}>
      <FlatList
        data={topicsData ?? []}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <TopicItem {...item} />}
        extraData={topicsData}
        ListEmptyComponent={isLoading ? <ActivityIndicator /> : null}
        refreshing={isLoading}
        onRefresh={refetch}
      />
    </Box>
  );
}
