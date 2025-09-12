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
import CountryPickerSheet, { type CountryPickerSheetRef } from '@/components/common/CountryPickerSheet/CountryPickerSheet';
import type { Control, FieldValues, Path } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Search01 } from '@/assets/icons/svg/Search01';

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
  const [country, setCountry] = useState<{ flag: string }>({
    // dialCode: '+84',
    flag: '🇻🇳',
  });
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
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

  // Custom renderer for each country option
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
    <Box mb={12}>
      <Text fontSize={FontSize.MEDIUM} color={colors.text} style={{ marginBottom: 8 }}>
        {t('labels.phoneNumber')}
      </Text>
      {/* Unified bordered container */}
      <Box
        flexDirection='row'
        alignItems='center'
        borderWidth={1}
        borderRadius={12}
        height={52}
        borderColor={isFocused ? colors.primary : colors.border}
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
          <Text fontSize={FontSize.EXTRA_EXTRA_LARGE} color={colors.text} style={{ transform: [{ translateY: 3 }] }}>
            {country.flag}
          </Text>
          <Animated.View style={[chevronAnimatedStyle, { marginLeft: 8 }]}>
            <ChevronDown size={16} color={colors.textSecondary ?? colors.text} />
          </Animated.View>
          <Box
            w={1}
            height={24}
            backgroundColor={colors.border}
            mx={8}
          />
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

      <CountryPickerSheet
        ref={pickerRef}
        onSelect={(item) => {
          setCountry({ flag: item.flag });
          onCountryChange?.(item.dial_code);
          setShowCountryPicker(false);
          setIsFocused(false);
        }}
      />
    </Box>
  );
}

