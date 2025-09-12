import SearchIcon from '@/assets/icons/svg/SearchIcon';
import { Header } from '@/components/common/Header/Header';
import { Box } from '@/components/common/Layout/Box';
import NewsCard from '@/features/explore/components/NewsCard';
import { INews } from '@/features/explore/types';
import { useSearchNewsMutation } from '@/features/saved/hooks/useSearchNewsMutation';
import { BorderRadius } from '@/theme/borderRadius';
import { useTheme } from '@react-navigation/native';
import { useLocalSearchParams } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, StyleSheet, TextInput } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';
const allNews: INews[] = [
  {
    id: 1,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
    title:
      'Sport and Society: How Major Events Impact Global Culture and Economy',
    authorName: 'Kyle Feldscher',
    readMins: 6,
  },
  {
    id: 2,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
    title: 'Why Sport Psychology is Crucial for Elite Athletes’ Success',
    authorName: 'Polina Shemanova',
    readMins: 3,
  },
  {
    id: 3,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
    title:
      'The Evolution of Sport: How Technology is Shaping the Future of Athletics',
    authorName: 'Michael Chen',
    readMins: 6,
  },
  {
    id: 4,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
    title:
      'The Evolution of Sport: How Technology is Shaping the Future of Athletics',
    authorName: 'Michael Chennnnnnnnnnnnnnnnnn',
    readMins: 6,
  },
  {
    id: 5,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
    title:
      'The Evolution of Sport: How Technology is Shaping the Future of Athletics',
    authorName: 'Michael Chen',
    readMins: 6,
  },
  {
    id: 6,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
    title:
      'The Evolution of Sport: How Technology is Shaping the Future of Athletics',
    authorName: 'Michael Chen',
    readMins: 6,
  },
  {
    id: 7,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
    title:
      'The Evolution of Sport: How Technology is Shaping the Future of Athletics',
    authorName: 'Michael Chen',
    readMins: 6,
  },
  {
    id: 8,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
    title:
      'The Evolution of Sport: How Technology is Shaping the Future of Athletics',
    authorName: 'Michael Chen',
    readMins: 6,
  },
  {
    id: 9,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
    title:
      'The Evolution of Sport: How Technology is Shaping the Future of Athletics',
    authorName: 'Michael Chen',
    readMins: 6,
  },
  {
    id: 10,
    imageUrl:
      'https://firebasestorage.googleapis.com/v0/b/azota-v1.appspot.com/o/1e634510f1b8cf0abe969c76c3fe684bdeeb3947.jpg?alt=media&token=93ceeebd-a98d-45c4-87dc-c95182dfdbbe',
    title:
      'The Evolution of Sport: How Technology is Shaping the Future of Athletics',
    authorName: 'Michael Chen',
    readMins: 6,
  },
];

const SearchNewsScreen = () => {
  const { t } = useTranslation('saved');

  const { searchText: initSearchText } = useLocalSearchParams<{
    searchText?: string;
  }>();
  const [searchText, setSearchText] = useState(initSearchText);
  const [inputSearchText, setInputSearchText] = useState(initSearchText);
  const { colors } = useTheme();

  // const {
  //   data: bookmarkData,
  //   isLoading,
  //   error,
  //   refetch,
  // } = useBookmarks({
  //   limit: 10,
  // });

  // const allNews = bookmarkData || [];
  // console.log(allNews);

  // const itemNewsCard:BookmarkCardItem[] = (bookmarkData ?? []).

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

  // if (isLoading) {
  //   return (
  //     <Box style={{ flex: 1, backgroundColor: colors.surface }}>
  //       <Header showBackButton={false} title={t('saved')} showMore={false} />
  //       <Box flex={1} justifyContent='center' alignItems='center'>
  //         <ActivityIndicator size='large' />
  //         <Text style={{ marginTop: 16 }}>Loading bookmarks...</Text>
  //       </Box>
  //     </Box>
  //   );
  // }

  // if (error) {
  //   return (
  //     <Box style={{ flex: 1, backgroundColor: colors.surface }}>
  //       <Header showBackButton={false} title={t('saved')} showMore={false} />
  //       <Box flex={1} justifyContent='center' alignItems='center' px={24}>
  //         <Text>Error loading bookmarks: {error.message}</Text>
  //       </Box>
  //     </Box>
  //   );
  // }

  return (
    <Box style={{ flex: 1, backgroundColor: colors.surface }}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: colors.surface }}>
        <Header showBackButton={false} title={t('saved')} showMore={false} />
      </SafeAreaView>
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
          data={allNews ?? []}
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <NewsCard news={item} searchText={searchText} />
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
