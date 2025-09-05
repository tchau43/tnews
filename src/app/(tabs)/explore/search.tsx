import { Box } from '@/components/common/Layout/Box';
import NewsCard from '@/features/explore/components/NewsCard';
import { useSearchNewsMutation } from '@/features/explore/hooks/useSearchNewsMutation';
import { BorderRadius } from '@/theme/borderRadius';
import { colors } from '@/theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@react-navigation/native';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Platform, StyleSheet, TextInput } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

const SearchNewsScreen = () => {
  const { t } = useTranslation('explore');
  const { top } = useSafeAreaInsets();

  const { searchText: initSearchText } = useLocalSearchParams<{
    searchText?: string;
  }>();
  const [searchText, setSearchText] = useState(initSearchText);
  const [inputSearchText, setInputSearchText] = useState(initSearchText);
  const { colors: themeColors } = useTheme();

  const inputRef = useRef<TextInput>(null);
  const { mutate, data: searchedNews, isPending } = useSearchNewsMutation();

  const handleSearch = () => {
    const q = inputSearchText?.trim();
    if (!q) return;
    setSearchText(q.toLowerCase());
  };

  useEffect(() => {
    if (searchText?.trim()) {
      mutate({ searchText: searchText.toLowerCase() });
    }
  }, [searchText, mutate]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeColors.surface }}>
      <Box px={24} paddingTop={10}>
        <Box
          flexDirection='row'
          alignItems='center'
          px={16}
          py={8}
          marginTop={20}
          backgroundColor={'rgba(213, 242, 252, 0.5)'}
          border={1}
          borderColor={'#56CBF5'}
          borderRadius={BorderRadius.FULL}
        >
          <Ionicons name='search' size={24} color={colors.greyscale[400]} />
          <TextInput
            ref={inputRef}
            style={[
              Platform.OS === 'ios' && {
                paddingVertical: 16,
              },
              styles.input,
            ]}
            placeholder={t('searchPlaceholder')}
            value={inputSearchText}
            onChangeText={setInputSearchText}
            onSubmitEditing={handleSearch}
          />
        </Box>

        <FlatList
          contentContainerStyle={{ marginTop: 24, paddingBottom: 60 }}
          data={searchedNews ?? []}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <NewsCard {...item} searchText={searchText} />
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
