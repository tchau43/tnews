import SearchIcon from '@/assets/icons/SearchIcon';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import type { INews } from '@/features/explore/types';
import NewsCard from '@/features/saved/components/NewsCard';
import { useSearchNewsMutation } from '@/features/saved/hooks/useSearchNewsMutation';
import { BorderRadius } from '@/theme/borderRadius';
import { useTheme } from '@react-navigation/native';
import { useLocalSearchParams } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Platform, StyleSheet, TextInput } from 'react-native';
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
  const { colors: themeColors } = useTheme();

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

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F6F8FA' }}>
      <Box
        justifyContent='center'
        align-items='center'
        flexDirection='row'
        mt={40}
      >
        <Text fontSize={20} fontWeight='bold'>
          {t('saved')}
        </Text>
      </Box>
      <Box px={24} paddingTop={10}>
        <Box
          flexDirection='row'
          alignItems='center'
          px={16}
          py={8}
          marginTop={20}
          backgroundColor='white'
          //   border={1}
          //   borderColor={themeColors.primary}
          borderRadius={BorderRadius.FULL}
        >
          <SearchIcon />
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
            value={inputSearchText}
            onChangeText={setInputSearchText}
            onSubmitEditing={handleSearch}
          />
        </Box>

        <FlatList
          contentContainerStyle={{ marginTop: 24, paddingBottom: 60 }}
          data={allNews ?? []}
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false} // ẩn thanh cuộn dọc
          showsHorizontalScrollIndicator={false} // ẩn thanh cuộn ngang
          renderItem={({ item }) => (
            <NewsCard news={item} searchText={searchText} />
          )}
          ItemSeparatorComponent={() => <Box h={16} />}
        />
      </Box>
    </SafeAreaView>
  );
};

export default SearchNewsScreen;

const styles = StyleSheet.create({
  input: {
    fontSize: 14,
  },
});
