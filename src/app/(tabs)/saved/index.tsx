import SearchIcon from '@/assets/icons/svg/SearchIcon';
import { Header } from '@/components/common/Header/Header';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import NewsCard from '@/features/saved/components/NewsCard';
import { useBookmarks } from '@/features/saved/hooks/useBookmarks';
import { useSearchNewsMutation } from '@/features/saved/hooks/useSearchNewsMutation';
import { BookmarkCardItem, toBookmarkCardItem } from '@/features/saved/types';
import { BorderRadius } from '@/theme/borderRadius';
import { useTheme } from '@react-navigation/native';
import { useLocalSearchParams } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  Platform,
  StyleSheet,
  TextInput,
} from 'react-native';
import { FlatList } from 'react-native-gesture-handler';

const SearchNewsScreen = () => {
  const { t } = useTranslation('saved');

  const { searchText: initSearchText } = useLocalSearchParams<{
    searchText?: string;
  }>();
  const [searchText, setSearchText] = useState(initSearchText);
  const [inputSearchText, setInputSearchText] = useState(initSearchText);
  const { colors } = useTheme();

  const {
    data: bookmarkData,
    isLoading,
    error,
    isError,
    refetch,
  } = useBookmarks({
    limit: 10,
  });
  // console.log('🚀 ~ SearchNewsScreen ~ bookmarkData:', bookmarkData);

  const allNews = bookmarkData || [];
  // console.log(allNews);

  const itemNewsCard: BookmarkCardItem[] =
    bookmarkData?.data.map((item, index) => toBookmarkCardItem(item)) || [];

  const inputRef = useRef<TextInput>(null);
  const { mutate, data: searchedNews, isPending } = useSearchNewsMutation();

  const handleSearch = useCallback(() => {
    const q = inputSearchText?.trim();
    if (!q || q === searchText) return;
    setSearchText(q.toLowerCase());
  }, [inputSearchText, searchText]);

  useEffect(() => {
    if (searchText?.trim()) {
      mutate({ searchText: searchText.toLowerCase() });
    }
  }, [searchText, mutate]);

  if (isLoading) {
    return (
      <Box style={{ flex: 1, backgroundColor: colors.surface }}>
        <Header showBackButton={false} title={t('saved')} showMore={false} />
        <Box flex={1} justifyContent='center' alignItems='center'>
          <ActivityIndicator size='large' />
          <Text style={{ marginTop: 16 }}>Loading bookmarks...</Text>
        </Box>
      </Box>
    );
  }

  if (error || isError) {
    return (
      <Box style={{ flex: 1, backgroundColor: colors.surface }}>
        <Header showBackButton={false} title={t('saved')} showMore={false} />
        <Box flex={1} justifyContent='center' alignItems='center' px={24}>
          <Text>Error loading bookmarks: {error.message}</Text>
        </Box>
      </Box>
    );
  }

  return (
    <Box style={{ flex: 1, backgroundColor: colors.surface }}>
      <Box style={{ backgroundColor: colors.surface }}>
        <Header showBackButton={false} title={t('saved')} showMore={false} />
      </Box>
      <Box px={24} paddingTop={10}>
        <Box
          flexDirection='row'
          alignItems='center'
          px={16}
          py={8}
          marginY={10}
          backgroundColor={colors.background}
          borderRadius={BorderRadius.FULL}
          onPress={() => inputRef.current?.focus()}
        >
          <Box onPress={() => inputRef.current?.focus()}>
            <SearchIcon />
          </Box>
          <TextInput
            ref={inputRef}
            style={[
              { paddingHorizontal: 8 },
              Platform.OS === 'ios' && {
                paddingVertical: 16,
              },
              styles.input,
            ]}
            placeholder={t('search')}
            placeholderTextColor={colors.text}
            value={inputSearchText}
            onChangeText={setInputSearchText}
            onSubmitEditing={handleSearch}
          />
        </Box>

        <FlatList
          contentContainerStyle={{ marginTop: 24, paddingBottom: 60 }}
          data={itemNewsCard ?? []}
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <NewsCard data={item} searchText={searchText} />
          )}
          ItemSeparatorComponent={() => <Box h={16} />}
        />
      </Box>
    </Box>
  );
};

export default SearchNewsScreen;

const styles = StyleSheet.create({
  input: {
    fontSize: 14,
  },
});
