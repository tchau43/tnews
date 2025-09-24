import React, { useMemo, useRef, useState } from 'react';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { FontSize } from '@/theme/fonts';
import Button from '@/components/common/Button';
import ChevronDownIcon from '@/assets/icons/ChevronDownIcon';
import CountryPickerSheet, {
  type CountryPickerSheetRef,
} from '@/components/common/CountryPickerSheet/CountryPickerSheet';
import { COUNTRIES } from '@/constants/countries';

const Country = ({ onNext }: { onNext: () => void }) => {
  const [countryCode, setCountryCode] = useState<string | null>(null);

  const { t } = useTranslation('setupAccount');
  const insets = useSafeAreaInsets();
  const { colors: themeColors } = useTheme();

  const pickerRef = useRef<CountryPickerSheetRef>(null);

  const selectedCountry = useMemo(
    () => COUNTRIES.find(item => item.code === countryCode),
    [countryCode],
  );

  return (
    <Box height={'100%'} flex={1} mt={16}>
      <Box flex={1}>
        <Text
          fontSize={FontSize.DISPLAY}
          fontWeight='semibold'
          style={{ lineHeight: 44 }}
        >
          {t('country.welcome')}
        </Text>
        <Text
          fontSize={FontSize.EXTRA_EXTRA_LARGE}
          fontWeight='semibold'
          style={{ marginTop: 12, lineHeight: 28 }}
        >
          {t('country.title')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          color={themeColors.textSecondary}
          style={{ marginTop: 4, lineHeight: 22, letterSpacing: -0.3 }}
        >
          {t('country.subTitle')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          fontWeight='medium'
          style={{ marginTop: 28, lineHeight: 22, letterSpacing: -0.3 }}
        >
          {t('country.country')}
        </Text>

        <TouchableOpacity
          onPress={() => pickerRef.current?.present()}
          style={[
            styles.countryButton,
            {
              backgroundColor: themeColors.background,
              borderColor: themeColors.border,
            },
          ]}
        >
          {countryCode ? (
            <Box flexDirection='row' alignItems='center' gap={8}>
              <Text fontSize={FontSize.MEDIUM} color={themeColors.text}>
                {selectedCountry?.flag}
              </Text>
              <Text color={themeColors.textSecondary}>
                {selectedCountry?.name}
              </Text>
            </Box>
          ) : (
            <Text
              color={themeColors.textSecondary}
              style={{ lineHeight: 26, letterSpacing: -0.3 }}
            >
              {t('country.selectCountry')}
            </Text>
          )}

          <ChevronDownIcon />
        </TouchableOpacity>

        <CountryPickerSheet
          ref={pickerRef}
          selectedCountry={selectedCountry ?? null}
          onSelectCountry={item => {
            setCountryCode(item.code);
          }}
        />
      </Box>

      <Box paddingBottom={insets.bottom + 6} gap={4}>
        <Button
          text={t('topics.continue')}
          contentStyle={{ paddingHorizontal: 13.5 }}
          textStyle={{
            fontWeight: 'semibold',
            fontSize: FontSize.LARGE,
            lineHeight: 24,
            letterSpacing: -0.3,
          }}
          onPress={onNext}
        />
      </Box>
    </Box>
  );
};

export default Country;

const styles = StyleSheet.create({
  countryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    padding: 12,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 10,
  },
});
