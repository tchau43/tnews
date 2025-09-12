import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  useMemo,
} from 'react';
import { TextInput as RNTextInput, TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import BottomSheet, {
  type AppBottomSheetRef,
} from '@/components/common/BottomSheet/BottomSheet';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { Search01 } from '@/assets/icons/svg/Search01';
import { useTranslation } from 'react-i18next';
import { COUNTRIES, type Country } from '@/constants/countries';

export interface CountryPickerSheetRef {
  open: () => void;
  close: () => void;
}

export interface CountryPickerSheetProps {
  onSelect: (item: Country) => void;
  onClose?: () => void;
  title?: string;
}

const CountryPickerSheet = forwardRef<
  CountryPickerSheetRef,
  CountryPickerSheetProps
>(({ onSelect, title, onClose }, ref) => {
  const { colors } = useTheme();
  const bottomSheetRef = useRef<AppBottomSheetRef>(null);
  const [searchValue, setSearchValue] = useState('');
  const { t } = useTranslation('personalData');

  useImperativeHandle(ref, () => ({
    open: () => bottomSheetRef.current?.present(),
    close: () => bottomSheetRef.current?.close(),
  }));

  // Filter countries based on search
  const filteredCountries = useMemo(() => {
    if (!searchValue.trim()) return COUNTRIES;

    const searchLower = searchValue.toLowerCase();
    return COUNTRIES.filter(
      country =>
        country.name.toLowerCase().includes(searchLower) ||
        country.dial_code.includes(searchValue) ||
        country.code.toLowerCase().includes(searchLower),
    );
  }, [searchValue]);

  // Render item for FlatList
  const renderCountryItem = ({ item }: { item: Country }) => (
    <TouchableOpacity
      onPress={() => {
        onSelect(item);
        bottomSheetRef.current?.close();
      }}
      style={{ backgroundColor: colors.background, paddingVertical: 12 }}
      accessibilityRole='button'
      accessibilityLabel={`Select ${item.name}, ${item.dial_code}`}
    >
      <Box flexDirection='row' alignItems='center' px={20}>
        <Text fontSize={28} color={colors.text} style={{ marginRight: 12 }}>
          {item.flag}
        </Text>
        <Box flex={1}>
          <Text fontSize={FontSize.LARGE} color={colors.text}>
            {item.name}
          </Text>
          <Text
            fontSize={FontSize.SMALL}
            color={colors.textSecondary}
            style={{ marginTop: 2 }}
          >
            {item.dial_code}
          </Text>
        </Box>
      </Box>
      <Box h={1} backgroundColor={colors.border} mt={8} mx={20} />
    </TouchableOpacity>
  );

  return (
    <BottomSheet
      ref={bottomSheetRef}
      snapPoints={['60%', '90%']}
      contentMode='auto'
      data={filteredCountries}
      renderItem={renderCountryItem}
      autoThreshold={15}
      onDismiss={() => {
        onClose?.();
        setSearchValue(''); // Reset search when closed
      }}
      flatListProps={{
        keyExtractor: (item: Country) => item.code,
        showsVerticalScrollIndicator: false,
        ListHeaderComponent: (
          <>
            {title ? (
              <Box px={16} pt={12} pb={4}>
                <Text fontSize={FontSize.LARGE} color={colors.text}>
                  {title}
                </Text>
              </Box>
            ) : null}

            <Box px={16} pt={12} pb={8}>
              <Box
                flexDirection='row'
                alignItems='center'
                backgroundColor={colors.surface}
                borderRadius={100}
                height={52}
                paddingX={12}
              >
                <Search01
                  size={24}
                  color={colors.text}
                  style={{ marginRight: 12, marginLeft: 4 }}
                />
                <RNTextInput
                  value={searchValue}
                  onChangeText={setSearchValue}
                  style={{ flex: 1, color: colors.text }}
                  placeholder={t('countryPicker.searchPlaceholder')}
                  placeholderTextColor={colors.placeholder}
                />
              </Box>
            </Box>
          </>
        ),
        ListEmptyComponent: (
          <Box py={20} alignItems='center'>
            <Text fontSize={FontSize.LARGE} color={colors.textSecondary}>
              {t('countryPicker.noResultsFound')}
            </Text>
          </Box>
        ),
      }}
    />
  );
});

CountryPickerSheet.displayName = 'CountryPickerSheet';

export default CountryPickerSheet;
