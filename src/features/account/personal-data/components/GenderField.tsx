import React from 'react';
import { TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import ChevronDown from '@/assets/icons/svg/ChevronDown';
import { useTranslation } from 'react-i18next';
import { Gender } from '../types/gender';
import BottomSheet, {
  type AppBottomSheetRef,
} from '@/components/common/BottomSheet/BottomSheet';

export interface GenderFieldProps {
  value?: Gender;
  onChange: (val: Gender) => void;
  visible?: boolean;
  onVisibleChange?: (next: boolean) => void;
}

export function GenderField({
  value,
  onChange,
  visible,
  onVisibleChange,
}: GenderFieldProps) {
  const { colors } = useTheme();
  const { t } = useTranslation('personalData');
  const sheetRef = React.useRef<AppBottomSheetRef>(null);

  React.useEffect(() => {
    if (visible === undefined) return;
    const sheet = sheetRef.current;
    if (!sheet) return;
    if (visible) sheet.present();
    else sheet.dismiss();
  }, [visible]);

  return (
    <Box gap={6} mb={12}>
      <Text fontSize={FontSize.MEDIUM} color={colors.text} fontWeight='medium'>
        {t('labels.gender')}
      </Text>
      <TouchableOpacity
        accessibilityRole='button'
        accessibilityLabel={t('labels.selectGender')}
        accessibilityState={{ expanded: visible === true }}
        onPress={() => {
          if (visible === undefined) {
            sheetRef.current?.present();
          } else {
            onVisibleChange?.(true);
          }
        }}
      >
        <Box
          px={12}
          py={14}
          borderRadius={12}
          borderWidth={1}
          flexDirection='row'
          alignItems='center'
          justifyContent='space-between'
          backgroundColor={colors.background}
          borderColor={colors.border}
        >
          <Text
            fontSize={FontSize.MEDIUM}
            color={value ? colors.text : colors.textSecondary}
          >
            {value ? t(`options.${value}`) : t('labels.selectGender')}
          </Text>
          <ChevronDown size={16} color={colors.textSecondary} />
        </Box>
      </TouchableOpacity>

      <BottomSheet
        ref={sheetRef}
        visible={visible}
        enableBackdropClose={true}
        onDismiss={() => {
          if (visible !== undefined) onVisibleChange?.(false);
        }}
      >
        <Box px={16} pt={8} pb={12}>
          <Box mb={20} alignItems='center'>
            <Text
              fontSize={FontSize.LARGE}
              fontWeight='semibold'
              color={colors.text}
            >
              {t('labels.selectGender')}
            </Text>
          </Box>
          {Object.values(Gender).map((option, idx, arr) => (
            <Box key={option}>
              <TouchableOpacity
                accessibilityRole='button'
                accessibilityState={{ selected: value === option }}
                onPress={() => {
                  onChange(option);
                  if (visible === undefined) {
                    sheetRef.current?.close();
                  } else {
                    onVisibleChange?.(false);
                  }
                }}
                style={{ paddingVertical: 16 }}
              >
                <Box flexDirection='row' alignItems='center' gap={12}>
                  <Box
                    width={18}
                    height={18}
                    borderRadius={9}
                    borderWidth={2}
                    borderColor={
                      value === option ? colors.primary : colors.border
                    }
                    alignItems='center'
                    justifyContent='center'
                  >
                    {value === option && (
                      <Box
                        width={8}
                        height={8}
                        borderRadius={4}
                        bgColor={colors.primary}
                      />
                    )}
                  </Box>
                  <Text fontSize={FontSize.MEDIUM} color={colors.text}>
                    {t(`options.${option}`)}
                  </Text>
                </Box>
              </TouchableOpacity>
              {idx < arr.length - 1 && (
                <Box height={1} bgColor={colors.border} />
              )}
            </Box>
          ))}
        </Box>
      </BottomSheet>
    </Box>
  );
}
