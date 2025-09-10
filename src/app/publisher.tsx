import React from 'react';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Author from '@/features/author/components/Author';
import { useGetAuthorDetail } from '@/features/author/hooks/useGetAuthorDetail';
import { useGetPosts } from '@/features/author/hooks/useGetPosts';
import PostItem from '@/features/post/PostItem';
import { colors } from '@/theme/colors';
import { useTheme } from '@react-navigation/native';
import { ActivityIndicator, FlatList, RefreshControl } from 'react-native';
import { Header } from '@/components/common/Header/Header';
import { useTranslation } from 'react-i18next';

export default function AuthorScreen() {
  const { data: authorData, isLoading: isLoadingAuthor } = useGetAuthorDetail();
  const { t } = useTranslation('author');
  const {
    data: postsData,
    isLoading: isLoadingPosts,
    isRefetching: isRefetchingPosts,
    refetch: refetchPosts,
  } = useGetPosts();
  const { colors: colorsTheme } = useTheme();

  return (
    <Box backgroundColor={colors.greyscale[25]}>
      <Header title={t('publisherTitle')} />
      <Box mt={16} mx={10}>
        {isLoadingAuthor ? (
          <Box flex={1} justifyContent='center' alignItems='center'>
            <ActivityIndicator size={'large'} color={colorsTheme.primary} />
          </Box>
        ) : authorData ? (
          <Author {...authorData} />
        ) : (
          <Text>No author found</Text>
        )}
        <FlatList
          data={postsData ?? []}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <PostItem {...item} />}
          ListEmptyComponent={
            isLoadingPosts ? (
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
      </Box>
    </Box>
  );
}
