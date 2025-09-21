import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  useMemo,
  useCallback,
} from 'react';
import { StyleSheet, Pressable } from 'react-native';
import {
  BottomSheetTextInput,
  BottomSheetFlatList,
} from '@gorhom/bottom-sheet';
import { useTheme } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { getFontFamily } from '@/components/common/Text/Text';
import BottomSheet, {
  type AppBottomSheetRef,
} from '@/components/common/BottomSheet/BottomSheet';
import { COUNTRIES, type Country } from '@/constants/countries';
import SearchIcon from '@/assets/icons/IconSearch';

export interface CountryPickerSheetRef {
  present: () => void;
  dismiss: () => void;
  close: () => void;
}

export interface CountryPickerSheetProps {
  onSelectCountry?: (country: Country) => void;
  selectedCountry?: Country | null;
  snapPoints?: string[];
}

const CountryPickerSheet = forwardRef<
  CountryPickerSheetRef,
  CountryPickerSheetProps
>(({ onSelectCountry, selectedCountry, snapPoints = ['40%'] }, ref) => {
  const bottomSheetRef = useRef<AppBottomSheetRef>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  useImperativeHandle(ref, () => ({
    present: () => bottomSheetRef.current?.present(),
    dismiss: () => bottomSheetRef.current?.dismiss(),
    close: () => bottomSheetRef.current?.close(),
  }));

  const filteredCountries = useMemo(() => {
    if (!searchQuery.trim()) {
      return COUNTRIES;
    }

    return COUNTRIES.filter(country =>
      country.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [searchQuery]);

  const handleSelectCountry = useCallback(
    (country: Country) => {
      onSelectCountry?.(country);
      bottomSheetRef.current?.close();
    },
    [onSelectCountry],
  );

  const clearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  const renderCountryItem = useCallback(
    ({ item }: { item: Country }) => (
      <Pressable
        style={[
          styles.countryItem,
          {
            backgroundColor:
              selectedCountry?.code === item.code
                ? colors.primary + '10'
                : 'transparent',
          },
        ]}
        onPress={() => handleSelectCountry(item)}
      >
        <Box
          flexDirection='row'
          alignItems='center'
          paddingX={16}
          paddingY={12}
        >
          <Text fontSize={FontSize.LARGE} style={styles.flag}>
            {item.flag}
          </Text>
          <Text
            fontSize={FontSize.MEDIUM}
            color={colors.text}
            style={styles.countryName}
          >
            {item.name}
          </Text>
        </Box>
      </Pressable>
    ),
    [selectedCountry, colors, handleSelectCountry],
  );

  const renderSearchInput = () => (
    <Box
      flexDirection='row'
      alignItems='center'
      marginX={16}
      marginBottom={16}
      paddingX={12}
      paddingY={8}
      style={[
        styles.searchContainer,
        {
          backgroundColor: colors.background,
          borderColor: colors.border,
        },
      ]}
    >
      <SearchIcon size={20} color={colors.textSecondary} />
      <BottomSheetTextInput
        style={[
          styles.searchInput,
          {
            color: colors.text,
          },
        ]}
        placeholder='Search'
        placeholderTextColor={colors.placeholder}
        value={searchQuery}
        onChangeText={setSearchQuery}
        autoCorrect={false}
        autoCapitalize='none'
      />
      {searchQuery.length > 0 && (
        <Pressable onPress={clearSearch} style={styles.clearButton}>
          <Text fontSize={FontSize.LARGE} color={colors.textSecondary}>
            ×
          </Text>
        </Pressable>
      )}
    </Box>
  );

  return (
    <BottomSheet
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      enablePanDownToClose
      enableOverDrag={false}
    >
      <Box flex={1} paddingX={0} paddingY={0}>
        {renderSearchInput()}

        <BottomSheetFlatList
          data={filteredCountries}
          keyExtractor={item => item.code}
          renderItem={renderCountryItem}
          showsVerticalScrollIndicator={true}
          style={styles.countryList}
          contentContainerStyle={[
            styles.countryListContent,
            { paddingBottom: Math.max(insets.bottom, 16) },
          ]}
          ListEmptyComponent={
            <Box alignItems='center' justifyContent='center' paddingY={40}>
              <Text fontSize={FontSize.MEDIUM} color={colors.textSecondary}>
                No countries found
              </Text>
            </Box>
          }
          keyboardShouldPersistTaps='handled'
        />
      </Box>
    </BottomSheet>
  );
});

CountryPickerSheet.displayName = 'CountryPickerSheet';

const styles = StyleSheet.create({
  searchContainer: {
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    fontSize: FontSize.MEDIUM,
    fontFamily: getFontFamily(),
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  clearButton: {
    padding: 4,
    marginLeft: 8,
  },
  countryList: {
    flex: 1,
    maxHeight: '100%',
  },
  countryListContent: {
    flexGrow: 1,
    paddingBottom: 16,
  },
  countryItem: {
    borderRadius: 8,
    marginHorizontal: 16,
    marginVertical: 2,
  },
  flag: {
    marginRight: 12,
    fontSize: 20,
  },
  countryName: {
    flex: 1,
    fontFamily: getFontFamily(),
  },
});

export default CountryPickerSheet;
