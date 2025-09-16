import SearchIcon from '@/assets/icons/svg/SearchIcon';
import { Header } from '@/components/common/Header/Header';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { INews } from '@/features/explore/types';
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

// const bookmarkData3 = {
//   data: [
//     {
//       id: 'a0c83f2d-7fa2-4ad2-ac00-7b08e5cad3a8',
//       createdAt: '2023-01-01T00:00:00Z',
//       updatedAt: '2023-01-01T00:00:00Z',
//       post: {
//         id: 'a0c83f2d-7fa2-4ad2-ac00-7b08e5cad3a8',
//         createdAt: '2023-01-01T00:00:00Z',
//         updatedAt: '2023-01-01T00:00:00Z',
//         content: 'Content about AI that is very detailed...',
//         imageUrl: 'https://example.com/image.jpg',
//         source: 'medium',
//         sourceUrl: 'https://vnexpress.net/ai-thay-doi-the-gioi-123456.html',
//         sourceId: 'vnexpress-123456',
//         author: 'author-name',
//         authorUrl: 'https://vnexpress.net/tac-gia/nguyenvana',
//         userId: '18f50f6d-1f40-4c8c-83d4-e999aeafd393',
//         sourceLink: 'https://techcrunch.com/ai-news',
//       },
//       user: {
//         id: 'a0c83f2d-7fa2-4ad2-ac00-7b08e5cad3a8',
//         createdAt: '2023-01-01T00:00:00Z',
//         updatedAt: '2023-01-01T00:00:00Z',
//         discordId: '123456789012345678',
//         email: 'user@example.com',
//         name: 'John Doe',
//         phone: '+1234567890',
//       },
//     },
//   ],
//   pagination: {
//     limit: 0,
//     afterCursor: 'string',
//     beforeCursor: 'string',
//     totalRecords: 0,
//   },
//   statusCode: 0,
//   message: 'string',
//   timestamp: '2025-09-12T07:22:39.504Z',
// };

// const bookmarkData2 = {
//   data: [
//     {
//       id: 'a0c83f2d-7fa2-4ad2-ac00-7b08e5cad3a8',
//       createdAt: '2023-01-01T00:00:00Z',
//       updatedAt: '2023-01-01T00:00:00Z',
//       post: {
//         id: 'a0c83f2d-7fa2-4ad2-ac00-7b08e5cad3a8',
//         createdAt: '2023-01-01T00:00:00Z',
//         updatedAt: '2023-01-01T00:00:00Z',
//         content: 'Content about AI that is very detailed...',
//         imageUrl: 'https://example.com/image.jpg',
//         source: 'medium',
//         sourceUrl: 'https://vnexpress.net/ai-thay-doi-the-gioi-123456.html',
//         sourceId: 'vnexpress-123456',
//         author: 'author-name',
//         authorUrl: 'https://vnexpress.net/tac-gia/nguyenvana',
//         userId: '18f50f6d-1f40-4c8c-83d4-e999aeafd393',
//         sourceLink: 'https://techcrunch.com/ai-news',
//       },
//       user: {
//         id: 'a0c83f2d-7fa2-4ad2-ac00-7b08e5cad3a8',
//         createdAt: '2023-01-01T00:00:00Z',
//         updatedAt: '2023-01-01T00:00:00Z',
//         discordId: '123456789012345678',
//         email: 'user@example.com',
//         name: 'John Doe',
//         phone: '+1234567890',
//       },
//     },
//     {
//       id: 'b1d94f3c-9ab1-4a42-b67c-2b98a6de4f11',
//       createdAt: '2023-02-02T00:00:00Z',
//       updatedAt: '2023-02-02T00:00:00Z',
//       post: {
//         id: 'b1d94f3c-9ab1-4a42-b67c-2b98a6de4f11',
//         createdAt: '2023-02-02T00:00:00Z',
//         updatedAt: '2023-02-02T00:00:00Z',
//         content: 'Another post about blockchain...',
//         imageUrl: 'https://example.com/blockchain.jpg',
//         source: 'vnexpress',
//         sourceUrl: 'https://vnexpress.net/blockchain-2023-654321.html',
//         sourceId: 'vnexpress-654321',
//         author: 'another-author',
//         authorUrl: 'https://vnexpress.net/tac-gia/tranvanb',
//         userId: '28e60f7d-2g41-5d9d-94e5-f111afafc494',
//         sourceLink: 'https://forbes.com/blockchain-news',
//       },
//       user: {
//         id: 'b1d94f3c-9ab1-4a42-b67c-2b98a6de4f11',
//         createdAt: '2023-02-02T00:00:00Z',
//         updatedAt: '2023-02-02T00:00:00Z',
//         discordId: '987654321098765432',
//         email: 'user2@example.com',
//         name: 'Jane Smith',
//         phone: '+9876543210',
//       },
//     },
//   ],
//   pagination: {
//     limit: 10,
//     afterCursor: 'b1d94f3c-9ab1-4a42-b67c-2b98a6de4f11',
//     beforeCursor: null,
//     totalRecords: 2,
//   },
//   statusCode: 200,
//   message: 'Success',
//   timestamp: '2025-09-12T07:30:00.000Z',
// };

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
