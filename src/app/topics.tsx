import React from 'react';
import { FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import TopicItem from '@/features/topics/components/TopicItem';
import { useGetTopics } from '@/features/topics/hooks/useGetTopics';
import { useTheme } from '@react-navigation/native';
import { Text } from '@/components/common/Text/Text';
import { Header } from '@/components/common/Header/Header';
import type { Topic } from '@/features/topics/types/topic';
import { useTranslation } from 'react-i18next';

export default function Topics() {
  const {
    data: topicsData,
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = useGetTopics();
  const { colors } = useTheme();
  const { t } = useTranslation('topic');

  return (
    <Box flex={1} bgColor={colors.surface}>
      <Header title={t('topicsTitle')} />
      <FlatList<Topic>
        data={topicsData ?? []}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <TopicItem {...item} />}
        contentContainerStyle={
          (topicsData?.length ?? 0) === 0
            ? { flexGrow: 1, justifyContent: 'center', alignItems: 'center' }
            : undefined
        }
        ListEmptyComponent={
          isLoading ? (
            <ActivityIndicator color={colors.primary} />
          ) : isError ? (
            <Text style={{ textAlign: 'center', color: colors.notification }}>
              Failed to load. Pull to retry.
            </Text>
          ) : null
        }
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
        }
      />
    </Box>
  );
}
