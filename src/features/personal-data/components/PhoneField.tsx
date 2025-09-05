import React, { useState, useEffect } from 'react';
import { TouchableOpacity, StyleSheet, BackHandler } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';
import { CountryPicker } from 'react-native-country-codes-picker';
import type { Control, FieldValues, Path } from 'react-hook-form';

export interface PhoneFieldProps<FV extends FieldValues> {
  control: Control<FV>;
  name: Path<FV>;
  onCountryChange?: (dialCode: string) => void;
}

export function PhoneField<FV extends FieldValues>({
  control,
  name,
  onCountryChange,
}: PhoneFieldProps<FV>) {
  const { colors } = useTheme();
  const [country, setCountry] = useState<{ dialCode: string; flag: string }>({
    dialCode: '+84',
    flag: '🇻🇳',
  });
  const [showCountryPicker, setShowCountryPicker] = useState(false);

  useEffect(() => {
    const backAction = () => {
      if (showCountryPicker) {
        setShowCountryPicker(false);
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, [showCountryPicker]);

  return (
    <Box style={{ gap: 0, marginBottom: 12 }}>
      <Text fontSize={FontSize.MEDIUM} color={colors.text}>
        Phone Number
      </Text>
      <Box style={styles.row}>
        <TouchableOpacity
          accessibilityRole='button'
          accessibilityLabel='Select country code'
          accessibilityState={{ expanded: showCountryPicker }}
          onPress={() => setShowCountryPicker(true)}
          activeOpacity={0.8}
          style={[
            styles.countryCode,
            {
              backgroundColor: colors.background,
              borderColor: colors.border,
            },
          ]}
        >
          <Text fontSize={FontSize.MEDIUM} color={colors.text}>
            {country.flag} {country.dialCode}
          </Text>
          <Feather name='chevron-down' size={16} color={colors.textSecondary} />
        </TouchableOpacity>
        <Box style={{ flex: 1 }}>
          <Input
            as={TextField}
            control={control}
            name={name}
            placeholder='Phone number'
            keyboardType='phone-pad'
            textContentType='telephoneNumber'
            autoComplete='tel'
            innerInputWrapper={{
              backgroundColor: colors.background,
              marginTop: -16,
              borderRadius: 16,
            }}
          />
        </Box>
      </Box>

      <CountryPicker
        lang={'en'}
        pickerButtonOnPress={item => {
          setCountry({ dialCode: item.dial_code, flag: item.flag });
          onCountryChange?.(item.dial_code);
          setShowCountryPicker(false);
        }}
        show={showCountryPicker}
        onBackdropPress={() => setShowCountryPicker(false)}
        searchMessage='Search country...'
        enableModalAvoiding={true}
        onRequestClose={() => setShowCountryPicker(false)}
        style={{
          modal: {
            height: '70%',
            backgroundColor: colors.surface,
          },
          countryName: {
            color: colors.text,
          },
          dialCode: {
            color: colors.textSecondary,
          },
        }}
      />
    </Box>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    gap: 8,
    minWidth: 90,
  },
});
