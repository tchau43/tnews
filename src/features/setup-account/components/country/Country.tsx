import React from 'react';
import { useTheme } from '@react-navigation/native';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  type CountryItem,
  CountryPicker,
} from 'react-native-country-codes-picker';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { FontSize } from '@/theme/fonts';
import Button from '@/components/common/Button';
import ChevronDownIcon from '@/assets/icons/ChevronDownIcon';
import i18next from 'i18next';

const Country = ({ onNext }: { onNext: () => void }) => {
  const [show, setShow] = useState(false);
  const [country, setCountry] = useState<CountryItem | null>(null);

  const { t } = useTranslation('setupAccount');
  const insets = useSafeAreaInsets();
  const { colors: themeColors } = useTheme();

  return (
    <Box height={'100%'} flex={1} mt={16}>
      <Box flex={1}>
        <Text fontSize={32} fontWeight='semibold'>
          {t('country.welcome')}
        </Text>
        <Text
          fontSize={FontSize.EXTRA_EXTRA_LARGE}
          fontWeight='semibold'
          style={{ marginTop: 12 }}
        >
          {t('country.title')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          color={themeColors.textSecondary}
          style={{ marginTop: 4 }}
        >
          {t('country.subTitle')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          fontWeight='medium'
          style={{ marginTop: 28 }}
        >
          {t('country.country')}
        </Text>

        <TouchableOpacity
          onPress={() => setShow(true)}
          style={[
            styles.countryButton,
            {
              backgroundColor: themeColors.background,
              borderColor: themeColors.border,
            },
          ]}
        >
          {country ? (
            <Box flexDirection='row' alignItems='center' gap={8}>
              <Text fontSize={FontSize.MEDIUM} color={themeColors.text}>
                {country?.flag}
              </Text>
              <Text color={themeColors.textSecondary}>
                {country.name[i18next.language] ?? country.name.en}
              </Text>
            </Box>
          ) : (
            <Text color={themeColors.textSecondary}>
              {t('country.selectCountry')}
            </Text>
          )}

          <ChevronDownIcon />
        </TouchableOpacity>

        <CountryPicker
          show={show}
          lang='en'
          pickerButtonOnPress={item => {
            setCountry(item);
            setShow(false);
          }}
          onBackdropPress={() => setShow(false)}
          style={{
            modal: {
              height: '70%',
              backgroundColor: themeColors.surface,
            },
            countryName: {
              color: themeColors.text,
            },
            dialCode: {
              color: themeColors.textSecondary,
            },
          }}
        />
      </Box>

      <Box paddingBottom={insets.bottom + 6} gap={4}>
        <Button
          text={t('topics.continue')}
          contentStyle={{ paddingHorizontal: 13.5 }}
          textStyle={{ fontWeight: 'semibold', fontSize: 16 }}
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
  },
});
