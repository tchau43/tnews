import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  useMemo,
} from 'react';
import { TouchableOpacity, FlatList } from 'react-native';
import { useTheme } from '@react-navigation/native';
import BottomSheet, {
  type AppBottomSheetRef,
} from '@/components/common/BottomSheet/BottomSheet';
import { BottomSheetTextInput } from '@gorhom/bottom-sheet';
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
  onSelect: (item: { dial_code: string; flag: string; code: string }) => void; 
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

    return countries.sort((a, b) => a.name.localeCompare(b.name));
  }, [searchValue]); 

  const renderCountryItem = ({ item }: { item: Country }) => (
    <TouchableOpacity
      onPress={() => {
        onSelect({
          dial_code: item.dial_code, 
          flag: item.flag, 
          code: item.code, 
        });
        bottomSheetRef.current?.close(); 
      }}
      style={{ backgroundColor: colors.background, paddingVertical: 12 }} 
      accessibilityRole='button' 
      accessibilityLabel={`Select ${item.name}, ${item.dial_code}`} 
    >
      <Box flexDirection='row' alignItems='center' px={20}>
        <Text
          fontSize={FontSize.HEADING}
          color={colors.text}
          style={{ marginRight: 12 }}
        >
          {item.flag}
        </Text>
        <Text fontSize={FontSize.LARGE} color={colors.text}>
          {item.name}
        </Text>
      </Box>
      <Box h={1} backgroundColor={colors.border} mt={8} mx={20} />
    </TouchableOpacity>
  );

  return (
    <BottomSheet
      ref={bottomSheetRef} 
      onDismiss={() => {
        onClose?.(); 
        setSearchValue(''); 
      }}
    >
      <Box backgroundColor={colors.card}>
        <Box px={16} pt={12} pb={12}>
          <Box
            flexDirection='row'
            alignItems='center'
            backgroundColor={colors.surface}
            borderRadius={100}
            height={52}
            px={12} 
            borderWidth={0}
          >
            <Search01 size={24} color={colors.text} style={{ marginLeft: 4 }} />
            <BottomSheetTextInput
              value={searchValue}
              onChangeText={setSearchValue}
              placeholder={t('countryPicker.searchPlaceholder')}
              style={{
                flex: 1,
                fontSize: 16,
                color: colors.text,
                marginLeft: 8,
              }}
              placeholderTextColor={colors.textSecondary}
            />
          </Box>
        </Box>
      </Box>

      <FlatList
        data={filteredCountries} 
        renderItem={renderCountryItem} 
        keyExtractor={(item: Country) => item.code} 
        showsVerticalScrollIndicator={false} 
        ListEmptyComponent={
          <Box py={20} alignItems='center'>
            <Text fontSize={FontSize.LARGE} color={colors.textSecondary}>
              {t('countryPicker.noResultsFound')}
            </Text>
          </Box>
        }
        style={{ flex: 1 }} 
      />
    </BottomSheet>
  );
});

CountryPickerSheet.displayName = 'CountryPickerSheet';

export default CountryPickerSheet;
