import { Box } from '@/components/common/Layout/Box';
import NewsCard from '@/features/explore/components/NewCard';
import { useSearchNewsMutation } from '@/features/explore/hooks/useSearchNewsMutation';
import { BorderRadius } from '@/theme/borderRadius';
import { colors } from '@/theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Platform,
  SafeAreaView,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { FlatList, ScrollView } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SearchNewsScreen = () => {
  const { t } = useTranslation('explore');
  const { top } = useSafeAreaInsets();
  const { searchText: initSearchText } = useLocalSearchParams<{
    searchText?: string;
  }>();

  // chỉ cần 2 state: input để gõ, search để query
  const [inputSearchText, setInputSearchText] = useState(initSearchText ?? '');
  const [searchText, setSearchText] = useState(initSearchText ?? '');

  const inputRef = useRef<TextInput>(null);

  const { mutate, data: searchedNews, isPending } = useSearchNewsMutation();

  const handleSearch = () => {
    if (!inputSearchText.trim()) return;
    setSearchText(inputSearchText);
    mutate({ searchText: inputSearchText });
  };

  useEffect(() => {
    if (initSearchText) {
      mutate({ searchText: initSearchText });
    }
  }, [initSearchText]);

  console.log('data: ', searchedNews);

  return (
    <SafeAreaView>
      <Box px={24} marginTop={top} paddingTop={25}>
        <Box
          flexDirection="row"
          alignItems="center"
          borderRadius={BorderRadius.FULL}
          px={16}
          py={8}
          marginTop={20}
          backgroundColor={'rgba(213, 242, 252, 0.5)'}
          borderColor={'#56CBF5'}
        >
          <Ionicons name="search" size={24} color={colors.greyscale[400]} />
          <TextInput
            ref={inputRef}
            style={[
              Platform.OS === 'ios' && { paddingVertical: 16 },
              { flex: 1 },
            ]}
            placeholder={t('searchPlaceholder')}
            value={inputSearchText}
            onChangeText={setInputSearchText}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
          />
        </Box>

        {isPending && (
          <Box marginTop={24} alignItems="center">
            <ActivityIndicator size="large" />
          </Box>
        )}

        {!isPending && (
          <Box marginTop={24} gap={16}>
            {searchedNews?.map(news => (
              <NewsCard key={news.id} {...news} searchText={searchText} />
            ))}
          </Box>
        )}
      </Box>
    </SafeAreaView>
  );
};

export default SearchNewsScreen;
