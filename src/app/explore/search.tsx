import React, { useCallback } from 'react';
import SearchIcon from '@/assets/icons/svg/SearchIcon';
import { Box } from '@/components/common/Layout/Box';
import NewsCard from '@/features/explore/components/NewsCard';
import { useSearchNewsMutation } from '@/features/explore/hooks/useSearchNewsMutation';
import { BorderRadius } from '@/theme/borderRadius';
import { useTheme } from '@react-navigation/native';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, FlatList, Platform, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FontSize } from '@/theme/fonts';

const SearchNewsScreen = () => {
  const { t } = useTranslation('explore');

  const { searchText: initSearchText } = useLocalSearchParams<{
    searchText?: string;
  }>();
  const [searchText, setSearchText] = useState(initSearchText ?? '');
  const [inputSearchText, setInputSearchText] = useState(initSearchText ?? '');
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const inputRef = useRef<TextInput>(null);
  const { mutate, data: searchedNews, isPending } = useSearchNewsMutation();

  const handleSearch = useCallback(() => {
    const q = inputSearchText?.toLocaleLowerCase().trim();
    setSearchText(q);
    mutate({ q });
  }, [inputSearchText, searchText]);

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
        <Box
          flexDirection='row'
          alignItems='center'
          px={16}
          py={8}
          marginTop={20}
          marginBottom={24}
          backgroundColor={colors.fontBg}
          border={1}
          borderColor={colors.primary}
          borderRadius={BorderRadius.FULL}
          onPress={() => inputRef.current?.focus()}
        >
          <SearchIcon />
          <TextInput
            ref={inputRef}
            style={[
              {
                paddingHorizontal: 8,
                paddingVertical: 8,
                fontSize: FontSize.MEDIUM,
                color: colors.text,
                ...Platform.select({
                  ios: { paddingVertical: 16 },
                  android: {},
                  default: {},
                }),
              },
            ]}
            placeholder={t('searchPlaceholder')}
            placeholderTextColor={colors.textSecondary}
            value={inputSearchText}
            onChangeText={setInputSearchText}
            onSubmitEditing={handleSearch}
          />
        </Box>

        {isPending ? (
          <Box flex={1} alignItems='center' justifyContent='center'>
            <ActivityIndicator size={'large'} color={colors.primary} />
          </Box>
        ) : (
          <FlatList
            data={searchedNews ?? []}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <NewsCard news={item} searchText={searchText} />
            )}
            ItemSeparatorComponent={() => <Box h={16} />}
          />
        )}
      </Box>
    </Box>
  );
};

export default SearchNewsScreen;
