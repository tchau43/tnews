import React, { useState, useEffect, useRef } from 'react';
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
import ErrorIcon from '@/assets/svg/ErrorIcon';
import { z } from 'zod';
// import { Search01 } from '@/assets/icons/svg/Search01';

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
  
  // Zod schema for phone number validation
  const phoneSchema = z.object({
    [name]: z.string()
      .min(1, t('validation.phoneNumberRequired'))
      .regex(/^[0-9\s\-\+\(\)]+$/, t('validation.phoneNumberInvalid'))
      .min(8, t('validation.phoneNumberTooShort'))
      .max(15, t('validation.phoneNumberTooLong')),
  });

  const [country, setCountry] = useState<{ flag: string }>({
    // dialCode: '+84',
    flag: '🇻🇳',
  });
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [currentValue, setCurrentValue] = useState<string>('');
  const chevronAnimation = useSharedValue(0);
  const pickerRef = useRef<CountryPickerSheetRef>(null);

  useEffect(() => {
    if (!showCountryPicker) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setShowCountryPicker(false);
      pickerRef.current?.close();
      return true;
    });
    return () => sub.remove();
  }, [showCountryPicker]);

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

  // Validation function
  const validatePhoneNumber = (value: string) => {
    try {
      phoneSchema.parse({ [name]: value });
      setLocalError(null);
      return true;
    } catch (err) {
      if (err instanceof z.ZodError) {
        setLocalError(err.issues[0]?.message || t('validation.phoneNumberInvalid'));
      }
      return false;
    }
  };

  // Get the current error (local validation or prop error)
  const currentError = localError || error;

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
        borderColor={currentError ? colors.error : isFocused ? colors.primary : colors.border}
        backgroundColor={colors.background}
      >
        <TouchableOpacity
          accessibilityRole='button'
          accessibilityLabel={t('accessibility.selectCountryCode')}
          accessibilityState={{ expanded: showCountryPicker }}
          onPress={() => {
            setShowCountryPicker(true);
            setIsFocused(true);
            pickerRef.current?.open();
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
            {country.flag}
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
            onBlur={() => {
              setIsFocused(false);
              // Validate on blur to check if field is empty
              if (currentValue.trim() === '') {
                setLocalError(t('validation.phoneNumberRequired'));
              }
            }}
            onChangeText={(text) => {
              setCurrentValue(text);
              // Clear error when user starts typing
              if (localError) {
                setLocalError(null);
              }
              // Validate on change for real-time feedback
              if (text.length > 0) {
                validatePhoneNumber(text);
              }
            }}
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

      {(currentError || hint) && (
        <Box flexDirection='row' alignItems='center' mt={8}>
          <ErrorIcon />
          <Text color={colors.error} fontSize={FontSize.SMALL} style={{ marginLeft: 4 }}>
            {currentError || hint}
          </Text>
        </Box>
      )}

      <CountryPickerSheet
        ref={pickerRef}
        onClose={() => {
          setShowCountryPicker(false);
          setIsFocused(false);
        }}
        onSelect={item => {
          setCountry({ flag: item.flag });
          onCountryChange?.(item.dial_code);
          setShowCountryPicker(false);
          setIsFocused(false);
        }}
      />
    </Box>
  );
}
