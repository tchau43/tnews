import React, { useCallback, useTransition } from 'react';
import { Box } from '@/components/common/Layout/Box';
import NewsCard from '@/features/explore/components/NewsCard';
import { useSearchNewsMutation } from '@/features/explore/hooks/useSearchNewsMutation';
import { useTheme } from '@react-navigation/native';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SearchHeader } from '@/components/common/Header/SearchHeader';
import { useBookmarks } from '@/features/saved/hooks/useBookmarks';

const SearchNewsScreen = () => {
  const { searchText: initSearchText } = useLocalSearchParams<{
    searchText?: string;
  }>();
  const [searchText, setSearchText] = useState(initSearchText ?? '');
  const [inputSearchText, setInputSearchText] = useState(initSearchText ?? '');
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const { mutate, data: searchedNews, isPending } = useSearchNewsMutation();
  const { data: bookmarkData } = useBookmarks();

  const handleSearch = useCallback(() => {
    const q = inputSearchText?.toLocaleLowerCase().trim();
    setSearchText(q);
    mutate({ q });
  }, [inputSearchText, searchText]);

  const filteredNews = (searchedNews ?? []).filter(item =>
    bookmarkData?.data.some(saved => saved.post.id === item.id),
  );

  useEffect(() => {
    const q = initSearchText?.toLocaleLowerCase().trim();
    if (q) {
      setSearchText(q);
      mutate({ q });
    }
  }, [initSearchText, mutate]);

  return (
    <Box flex={1} bgColor={colors.surface} pt={insets.top}>
      <Box flex={1} px={24} paddingTop={10}>
        <SearchHeader
          inputSearchText={inputSearchText}
          setInputSearchText={setInputSearchText}
          onSubmit={handleSearch}
        />

        {isPending ? (
          <Box flex={1} alignItems='center' justifyContent='center'>
            <ActivityIndicator size={'large'} color={colors.primary} />
          </Box>
        ) : (
          <FlatList
            data={filteredNews ?? []}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <NewsCard news={item} searchText={searchText} />
            )}
            ItemSeparatorComponent={() => <Box h={16} />}
            showsVerticalScrollIndicator={false}
          />
        )}
      </Box>
    </Box>
  );
};

export default SearchNewsScreen;
