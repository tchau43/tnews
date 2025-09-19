import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useGetPosts } from '@/features/author/hooks/useGetPosts';
import PostItem from '@/features/post/components/PostItem';
import { useTheme } from '@react-navigation/native';
import { ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { Header } from '@/components/common/Header/Header';
import { useGetPublisherDetail } from '@/features/author/hooks/useGetPublisherDetail';
import PublisherItem from '@/features/author/components/PublisherItem';
import { useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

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
  const { colors } = useTheme();
  const { top } = useSafeAreaInsets();
  const { t } = useTranslation(['publisherDetail', 'post']);

  return (
    <Box paddingTop={top} backgroundColor={colors.surface} flex={1}>
      <Header title={publisherData ? publisherData?.name : ''} />
      <Box px={16} flex={1}>
        {isLoadingPublisher ? (
          <Box flex={1} justifyContent='center' alignItems='center'>
            <ActivityIndicator size={'large'} color={colors.primary} />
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
                  <ActivityIndicator color={colors.primary} />
                ) : (
                  <Text color={colors.textSecondary}>
                    {t('post:no_posts_yet')}
                  </Text>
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
          <Text color={colors.textSecondary}>
            {t('publisherDetail:no_publisher_found')}
          </Text>
        )}
      </Box>
    </Box>
  );
}
