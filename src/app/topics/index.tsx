import React from 'react';
import { FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import TopicItem from '@/features/topics/components/TopicItem';
import { useGetTopics } from '@/features/topics/hooks/useGetTopics';
import { useTheme } from '@react-navigation/native';

export default function Topics() {
  const { data: topicsData, isLoading, refetch, isRefetching } = useGetTopics();
  const { colors } = useTheme();

  return (
    <Box flex={1} bgColor={colors.surface}>
      <FlatList
        data={topicsData ?? []}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <TopicItem {...item} />}
        ListEmptyComponent={
          isLoading ? <ActivityIndicator color={colors.primary} /> : null
        }
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
        }
      />
    </Box>
  );
}
