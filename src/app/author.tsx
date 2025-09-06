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

export default function AuthorScreen() {
  const {
    data: authorData,
    isLoading: isLoadingAuthor,
    isRefetching,
    refetch,
  } = useGetAuthorDetail();
  const { data: postsData, isLoading: isLoadingPosts } = useGetPosts();
  const { colors: colorsTheme } = useTheme();

  if (!authorData) return <Text>No author found</Text>;

  return (
    <Box bgColor={colors.greyscale[25]}>
      <Box mt={18} mx={10}>
        {isLoadingAuthor ? (
          <Box flex={1} justifyContent='center' alignItems='center'>
            <ActivityIndicator size={'large'} color={colorsTheme.primary} />
          </Box>
        ) : (
          <Author {...authorData} />
        )}
        <FlatList
          data={postsData ?? []}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <PostItem {...item} />}
          extraData={postsData}
          ListEmptyComponent={isLoadingPosts ? <ActivityIndicator /> : null}
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
          }
        />
      </Box>
    </Box>
  );
}
