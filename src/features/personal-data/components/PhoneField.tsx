import React, { useState, useEffect } from 'react';
import { TouchableOpacity, StyleSheet, BackHandler } from 'react-native';
import { useTheme } from '@react-navigation/native';
import ChevronDown from '@/components/common/Icons/ChevronDown';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';
import { CountryPicker } from 'react-native-country-codes-picker';
import type { Control, FieldValues, Path } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation('personalData');
  const { t: tCommon } = useTranslation('common');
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
    <Box >
      <Text fontSize={FontSize.MEDIUM} color={colors.text}>
        {t('labels.phoneNumber')}
      </Text>
      <Box flexDirection='row' alignItems='center'>
        <TouchableOpacity
          accessibilityRole='button'
          accessibilityLabel='Select country code'
          accessibilityState={{ expanded: showCountryPicker }}
          onPress={() => setShowCountryPicker(true)}
          activeOpacity={0.8}
          style={[
            {
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              paddingHorizontal: 12,
              borderWidth: 1,
              gap: 8,
              minWidth: 90,
              backgroundColor: colors.background,
              borderColor: colors.border,
              borderRadius: 12,
              borderTopRightRadius: 0,
              borderBottomRightRadius: 0,
              borderRightWidth: 0,
              height: 52,
            },
          ]}
        >
          <Text fontSize={FontSize.MEDIUM} color={colors.text}>
            {country.flag} {country.dialCode}
          </Text>
          <ChevronDown size={16} color={colors.textSecondary} />
        </TouchableOpacity>
        <Box style={{ flex: 1 }}>
          <Input
            as={TextField}
            control={control}
            name={name}
            placeholder={t('placeholders.phoneNumber')}
            keyboardType='phone-pad'
            textContentType='telephoneNumber'
            autoComplete='tel'
            innerInputWrapper={{
              backgroundColor: colors.background,
              marginTop: -7.5,
              borderRadius: 12,
              borderTopLeftRadius: 0,
              borderBottomLeftRadius: 0,
              borderLeftWidth: 0,
              height: 52,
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
        searchMessage={tCommon('search') as unknown as string}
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
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    gap: 8,
    minWidth: 90,
  },
});
