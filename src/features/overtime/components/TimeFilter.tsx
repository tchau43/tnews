import React from 'react';
import { TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import BottomSheet from '@/components/common/BottomSheet/BottomSheet';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BiFilterLeft } from '@/assets/icons/svg/BiFilterLeft';
import { FontSize } from '@/theme/fonts';
import Button from '@/components/common/Button/Button';
import { useBottomSheet } from '@/hooks/useBottomSheet';

export type TimePeriodKey =
  | 'thisMonth'
  | 'lastMonth'
  | 'lastThreeMonths'
  | 'thisYear';

interface TimeFilterProps {
  selectedPeriod?: TimePeriodKey;
  onPeriodChange?: (period: TimePeriodKey) => void;
  style?: object;
}

export default function TimeFilter({
  selectedPeriod = 'thisMonth',
  onPeriodChange,
  style,
}: TimeFilterProps) {
  const { colors } = useTheme();
  const { t } = useTranslation('overtime');
  const [tempPeriod, setTempPeriod] =
    React.useState<TimePeriodKey>(selectedPeriod);
  const [currentPeriod, setCurrentPeriod] =
    React.useState<TimePeriodKey>(selectedPeriod);
  const { ref: sheetRef, present, dismiss, close } = useBottomSheet();

  React.useEffect(() => {
    setTempPeriod(selectedPeriod);
    setCurrentPeriod(selectedPeriod);
  }, [selectedPeriod]);

  const handlePresent = React.useCallback(() => {
    const hasRef = !!sheetRef.current;
    if (!hasRef) {
      return;
    }
    present();
  }, []);

  return (
    <Box px={16} pb={16} style={style}>
      <TouchableOpacity onPress={handlePresent}>
        <Box
          flexDirection='row'
          alignItems='center'
          gap={8}
          px={12}
          py={8}
          borderRadius={9999}
          borderWidth={1}
          borderColor={colors.border}
          bgColor={colors.card}
          alignSelf='flex-start'
        >
          <BiFilterLeft
            size={24}
            strokeWidth={1}
            strokeColor={colors.textSecondary}
            color={colors.textSecondary}
          />
          <Text
            fontSize={FontSize.MEDIUM}
            fontWeight='medium'
            color={colors.text}
          >
            {t(currentPeriod)}
          </Text>
        </Box>
      </TouchableOpacity>

      <BottomSheet ref={sheetRef} initialIndex={0}>
        <Box px={16} pt={8} pb={24}>
          {[
            { key: 'thisMonth', label: t('thisMonth') },
            { key: 'lastMonth', label: t('lastMonth') },
            { key: 'lastThreeMonths', label: t('lastThreeMonths') },
            { key: 'thisYear', label: t('thisYear') },
          ].map((opt, idx, arr) => {
            const selected = tempPeriod === (opt.key as TimePeriodKey);
            return (
              <Box key={opt.key}>
                <TouchableOpacity
                  onPress={() => setTempPeriod(opt.key as TimePeriodKey)}
                  style={{ paddingVertical: 14 }}
                >
                  <Box flexDirection='row' alignItems='center' gap={12}>
                    <Box
                      width={16}
                      height={16}
                      borderRadius={10}
                      borderWidth={!selected ? 1 : 5}
                      borderColor={selected ? colors.primary : colors.border}
                      alignItems='center'
                      justifyContent='center'
                      // bgColor={selected ? colors.background : 'transparent'}
                    >
                      {/* {selected && (
                        <Box
                          width={10}
                          height={10}
                          borderRadius={1}
                          bgColor={colors.background}
                        />
                      )} */}
                    </Box>
                    <Text
                      fontSize={FontSize.MEDIUM}
                      fontWeight={selected ? 'semibold' : 'normal'}
                      color={colors.text}
                    >
                      {opt.label}
                    </Text>
                  </Box>
                </TouchableOpacity>
                <Box height={1} bgColor={colors.border} />
              </Box>
            );
          })}

          <Box flexDirection='row' gap={16} mt={24}>
            <Button
              variant='tertiary-outline'
              text={t('reset', { defaultValue: 'Reset' })}
              style={{ flex: 1 }}
              contentStyle={{
                height: 48,
                borderWidth: 1,
                borderColor: colors.primary,
              }}
              outlineBaseColor={colors.primary}
              textStyle={{ color: colors.primary, fontSize: FontSize.LARGE, fontWeight: 'semibold' }}
              onPress={() => {
                setTempPeriod('thisMonth');
              }}
            />
            <Button
              variant='primary'
              text={t('apply', { defaultValue: 'Apply' })}
              style={{ flex: 1 }}
              contentStyle={{
                height: 48,
                backgroundColor: colors.primary,
              }}
              textStyle={{
                fontSize: FontSize.LARGE,
                fontWeight: '600',
                color: colors.background,
              }}
              onPress={() => {
                setCurrentPeriod(tempPeriod);
                onPeriodChange?.(tempPeriod);
                sheetRef.current?.dismiss();
              }}
            />
          </Box>
        </Box>
      </BottomSheet>
    </Box>
  );
}
