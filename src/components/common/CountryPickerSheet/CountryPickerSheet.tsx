import React, { forwardRef, useImperativeHandle, useRef, useState, useMemo } from 'react';
import { TextInput as RNTextInput, TouchableOpacity, FlatList } from 'react-native';
import { useTheme } from '@react-navigation/native';
import BottomSheet, { type AppBottomSheetRef } from '@/components/common/BottomSheet/BottomSheet';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { Search01 } from '@/assets/icons/svg/Search01';
import { useTranslation } from 'react-i18next';
import { COUNTRIES, type Country } from '@/constants/countries';
import TextField from '../TextField/TextField';

export interface CountryPickerSheetRef {
  open: () => void;
  close: () => void;
}

export interface CountryPickerSheetProps {
  onSelect: (item: { dial_code: string; flag: string }) => void;
  onClose?: () => void;
  title?: string;
}

const CountryPickerSheet = forwardRef<CountryPickerSheetRef, CountryPickerSheetProps>(
  ({ onSelect, title, onClose }, ref) => {
    const { colors } = useTheme();
    const bottomSheetRef = useRef<AppBottomSheetRef>(null);
    const [searchValue, setSearchValue] = useState('');
    const { t } = useTranslation('personalData');

    useImperativeHandle(ref, () => ({
      open: () => bottomSheetRef.current?.present(),
      close: () => bottomSheetRef.current?.close(),
    }));

    // Filter and sort countries based on search
    const filteredCountries = useMemo(() => {
      let countries = COUNTRIES;
      
      if (searchValue.trim()) {
        const searchLower = searchValue.toLowerCase();
        countries = COUNTRIES.filter(
          country =>
            country.name.toLowerCase().includes(searchLower) ||
            country.dial_code.includes(searchValue) ||
            country.code.toLowerCase().includes(searchLower),
        );
      }
      
      // Sort countries alphabetically by name
      return countries.sort((a, b) => a.name.localeCompare(b.name));
    }, [searchValue]);

    // Render item for FlatList
    const renderCountryItem = ({ item }: { item: Country }) => (
      <TouchableOpacity
        onPress={() => {
          onSelect({ dial_code: item.dial_code, flag: item.flag });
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
          {/* <Box flex={1}> */}
            <Text fontSize={FontSize.LARGE} color={colors.text}>
              {item.name}
            </Text>
            {/* <Text
              fontSize={FontSize.SMALL}
              color={colors.textSecondary}
              style={{ marginTop: 2 }}
            >
              {item.dial_code}
            </Text> */}
          {/* </Box> */}
        </Box>
        <Box h={1} backgroundColor={colors.border} mt={8} mx={20} />
      </TouchableOpacity>
    );

    return (
      <BottomSheet
        ref={bottomSheetRef}
        // snapPoints={['60%']}
        contentMode='flatlist'
        data={filteredCountries}
        renderItem={renderCountryItem}
        keyboardBehavior="extend"
        keyboardBlurBehavior="restore"
        android_keyboardInputMode="adjustResize"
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
                 <TextField
                   value={searchValue}
                   onChangeText={setSearchValue}
                   placeholder={t('countryPicker.searchPlaceholder')}
                   left={<Search01 size={24} color={colors.text} style={{ marginLeft: 4 }}/>}
                   containerStyle={{ marginBottom: 0 }}
                   innerInputWrapper={{
                     backgroundColor: colors.surface,
                     borderRadius: 100,
                     height: 52,
                     paddingHorizontal: 12,
                     borderWidth: 0,
                   }}
                 />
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
  },
);

CountryPickerSheet.displayName = 'CountryPickerSheet';

export default CountryPickerSheet;