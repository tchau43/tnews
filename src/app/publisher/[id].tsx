import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useGetPosts } from '@/features/author/hooks/useGetPosts';
import PostItem from '@/features/post/PostItem';
import { colors } from '@/theme/colors';
import { useTheme } from '@react-navigation/native';
import { ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { Header } from '@/components/common/Header/Header';
import { useGetPublisherDetail } from '@/features/author/hooks/useGetPublisherDetail';
import PublisherItem from '@/features/author/components/PublisherItem';
import { useLocalSearchParams } from 'expo-router';

export default function PublisherDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: publisherData, isLoading: isLoadingPublisher } =
    useGetPublisherDetail(id);
  const {
    data: postsData,
    isFetching: isFetchingPosts,
    isPlaceholderData,
    isRefetching: isRefetchingPosts,
    refetch: refetchPosts,
  } = useGetPosts(publisherData?.id);
  const { colors: colorsTheme } = useTheme();

  return (
    <Box backgroundColor={colors.greyscale[25]} mx={10} flex={1}>
      <Header title={publisherData ? publisherData?.name : ''} />
      <Box mx={10} flex={1}>
        {isLoadingPublisher ? (
          <Box flex={1} justifyContent='center' alignItems='center'>
            <ActivityIndicator size={'large'} color={colorsTheme.primary} />
          </Box>
        ) : publisherData ? (
          <>
            <PublisherItem {...publisherData} clickable={false} />
            <FlatList
              data={postsData ?? []}
              keyExtractor={item => item.id}
              renderItem={({ item }) => <PostItem {...item} />}
              ListEmptyComponent={
                isFetchingPosts || isPlaceholderData ? (
                  <ActivityIndicator color={colorsTheme.primary} />
                ) : (
                  <Text color={colors.greyscale[400]}>No posts yet</Text>
                )
              }
              refreshControl={
                <RefreshControl
                  refreshing={isRefetchingPosts}
                  onRefresh={refetchPosts}
                />
              }
            />
          </>
        ) : (
          <Text>No publisher found</Text>
        )}
      </Box>
    </Box>
  );
}
