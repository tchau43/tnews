import React, { useState, useEffect } from 'react';
import { TouchableOpacity, BackHandler } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import ChevronDown from '@/assets/icons/svg/ChevronDown';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';
import CountryPickerSheet, {
  type CountryPickerSheetRef,
} from '@/components/common/CountryPickerSheet/CountryPickerSheet';
import type { Control, FieldValues, Path } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import type { Country } from '@/constants/countries';
import { useBottomSheet } from '@/hooks/useBottomSheet';

export interface PhoneFieldProps<FV extends FieldValues> {
  control: Control<FV>;
  name: Path<FV>;
  onCountryChange?: (dialCode: string) => void;
  error?: string;
  hint?: string;
}

export function PhoneField<FV extends FieldValues>({
  control,
  name,
  onCountryChange,
  error,
  hint,
}: PhoneFieldProps<FV>) {
  const { colors } = useTheme();
  const { t } = useTranslation('personalData');
  const [selectedCountry, setSelectedCountry] = useState<Country | null>({
    name: 'Vietnam',
    dial_code: '+84',
    code: 'VN',
    flag: '🇻🇳',
  });
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const chevronAnimation = useSharedValue(0);
  const { ref: pickerRef, present, close } = useBottomSheet();

  useEffect(() => {
    if (!showCountryPicker) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setShowCountryPicker(false);
      close();
      return true;
    });
    return () => sub.remove();
  }, [showCountryPicker, close]);

  useEffect(() => {
    chevronAnimation.value = withTiming(showCountryPicker ? 1 : 0, {
      duration: 200,
    });
  }, [showCountryPicker]);

  const chevronAnimatedStyle = useAnimatedStyle(() => {
    const rotate = interpolate(chevronAnimation.value, [0, 1], [0, 180]);
    return {
      transform: [{ rotate: `${rotate}deg` }],
    };
  });

  return (
    <Box mb={12}>
      <Text
        fontSize={FontSize.MEDIUM}
        color={colors.text}
        fontWeight='medium'
        style={{ marginBottom: 8 }}
      >
        {t('labels.phoneNumber')}
      </Text>
      {/* Unified bordered container */}
      <Box
        flexDirection='row'
        alignItems='center'
        borderWidth={0.9}
        borderRadius={12}
        height={52}
        borderColor={
          error ? colors.error : isFocused ? colors.primary : colors.border
        }
        backgroundColor={colors.background}
      >
        <TouchableOpacity
          accessibilityRole='button'
          accessibilityLabel={t('accessibility.selectCountryCode')}
          accessibilityState={{ expanded: showCountryPicker }}
          onPress={() => {
            setShowCountryPicker(true);
            setIsFocused(true);
            present();
          }}
          activeOpacity={0.8}
          style={[
            {
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: 90,
              height: '100%',
            },
          ]}
        >
          <Text
            fontSize={FontSize.EXTRA_EXTRA_LARGE}
            color={colors.text}
            style={{ transform: [{ translateY: 0 }] }}
          >
            {selectedCountry?.flag || '🇻🇳'}
          </Text>
          <Animated.View style={[chevronAnimatedStyle, { marginLeft: 8 }]}>
            <ChevronDown
              size={16}
              color={colors.textSecondary ?? colors.text}
            />
          </Animated.View>
          <Box w={1} height={24} backgroundColor={colors.border} mx={8} />
        </TouchableOpacity>
        <Box style={{ flex: 1 }} ml={-16}>
          <Input
            as={TextField}
            control={control}
            name={name}
            placeholder={t('placeholders.phoneNumber')}
            keyboardType='phone-pad'
            textContentType='telephoneNumber'
            autoComplete='tel'
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            innerInputWrapper={{
              backgroundColor: 'transparent',
              borderWidth: 0,
              marginTop: 0,
              borderRadius: 0,
              height: 52,
              paddingBottom: 8,
            }}
          />
        </Box>
      </Box>

      {(error || hint) && (
        <Text color={colors.error} style={{ marginTop: 8 }}>
          {error || hint}
        </Text>
      )}

      <CountryPickerSheet
        ref={pickerRef}
        selectedCountry={selectedCountry}
        onSelectCountry={country => {
          setSelectedCountry(country);
          onCountryChange?.(country.dial_code);
          setShowCountryPicker(false);
          setIsFocused(false);
        }}
      />
    </Box>
  );
}
