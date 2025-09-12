import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { TextInput as RNTextInput, TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import BottomSheet, { type AppBottomSheetRef } from '@/components/common/BottomSheet/BottomSheet';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { CountryList } from 'react-native-country-codes-picker';
import { FontSize } from '@/theme/fonts';
import { Search01 } from '@/assets/icons/svg/Search01';
import { useTranslation } from 'react-i18next';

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
    const { t, i18n } = useTranslation('personalData');
    useImperativeHandle(ref, () => ({
      open: () => bottomSheetRef.current?.present(),
      close: () => bottomSheetRef.current?.close(),
    }));

    const CountryItemTemplate = (props: any) => {
      const { item, name, onPress, style } = props;
      return (
        <TouchableOpacity
          onPress={() => onPress?.(item)}
          style={[style, { backgroundColor: colors.background, paddingVertical: 4 }]}
          accessibilityRole='button'
        >
          <Box flexDirection='row' alignItems='center' px={20}>
            <Text fontSize={32} color={colors.text} style={{ marginRight: 12 }}>
              {item?.flag}
            </Text>
            <Text fontSize={FontSize.LARGE} color={colors.text}>
              {name}
            </Text>
          </Box>
          <Box h={1} backgroundColor={colors.border} mt={8} mx={20} />
        </TouchableOpacity>
      );
    };

    return (
      <BottomSheet
        ref={bottomSheetRef}
        snapPoints={["40%"]}
        onDismiss={() => {
          onClose?.();
        }}
      >
        {title ? (
          <Box px={16} pt={12} pb={4}>
            <Text fontSize={FontSize.LARGE} color={colors.text}>{title}</Text>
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
            <Search01 size={24} color={colors.text} style={{ marginRight: 12, marginLeft: 4 }} />
            <RNTextInput
              value={searchValue}
              onChangeText={setSearchValue}
              style={{ flex: 1, color: colors.text }}
              placeholder={t('countryPicker.searchPlaceholder')}
              placeholderTextColor={colors.placeholder}
            />
          </Box>
        </Box>

        <CountryList
          lang={'en'}
          searchValue={searchValue}
          itemTemplate={CountryItemTemplate}
          style={{
            itemsList: {
              backgroundColor: colors.background,
            },
          }}
          pickerButtonOnPress={(item: { dial_code: string; flag: string }) => {
            onSelect(item);
            bottomSheetRef.current?.close();
          }}
        />
      </BottomSheet>
    );
  },
);

CountryPickerSheet.displayName = 'CountryPickerSheet';

export default CountryPickerSheet;


