import React from 'react';
import { TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';

import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { BiFilterLeft } from '@/assets/icons/svg/BiFilterLeft';
import { FontSize } from '@/theme/fonts';
import Button from '@/components/common/Button/Button';

export type TimePeriodKey = 'thisMonth' | 'lastMonth' | 'lastThreeMonths' | 'thisYear';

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
  const sheetRef = React.useRef<BottomSheetModal>(null);
  const [tempPeriod, setTempPeriod] = React.useState<TimePeriodKey>(selectedPeriod);
  const [currentPeriod, setCurrentPeriod] = React.useState<TimePeriodKey>(selectedPeriod);

  React.useEffect(() => {
    console.log('[TimeFilter] mounted');
    return () => console.log('[TimeFilter] unmounted');
  }, []);

  React.useEffect(() => {
    console.log('[TimeFilter] selectedPeriod prop changed ->', selectedPeriod);
    setTempPeriod(selectedPeriod);
    setCurrentPeriod(selectedPeriod);
  }, [selectedPeriod]);

  const handlePresent = React.useCallback(() => {
    const hasRef = !!sheetRef.current;
    console.log('[TimeFilter] pill pressed. hasRef =', hasRef);
    if (!hasRef) {
      console.log('[TimeFilter] sheetRef.current is null - provider/setup issue?');
      return;
    }
    sheetRef.current?.present();
  }, []);

  return (
    <Box px={16} pb={16} style={style}>
      <TouchableOpacity onPress={handlePresent}>
        <Box
          flexDirection='row'
          alignItems='center'
          gap={8}
          px={12}
          py={12}
          borderRadius={20}
          borderWidth={1}
          borderColor={colors.border}
          bgColor={colors.card}
          alignSelf='flex-start'
        >
          <BiFilterLeft size={16} color={colors.textSecondary} />
          <Text fontSize={FontSize.MEDIUM} fontWeight='medium' color={colors.text}>
            {t(currentPeriod)}
          </Text>
        </Box>
      </TouchableOpacity>

      <BottomSheetModal
        ref={sheetRef}
        index={0}
        snapPoints={["45%"]}
        backdropComponent={(props) => (
          <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            pressBehavior='close'
          />
        )}
        backgroundStyle={{ backgroundColor: colors.card, borderRadius: 20 }}
        handleIndicatorStyle={{ backgroundColor: colors.border }}
        onChange={(index) => {
          console.log('[TimeFilter] BottomSheet onChange index =', index);
        }}
      >
        <BottomSheetView>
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
                  <TouchableOpacity onPress={() => { console.log('[TimeFilter] select period ->', opt.key); setTempPeriod(opt.key as TimePeriodKey); }} style={{ paddingVertical: 14 }}>
                    <Box flexDirection='row' alignItems='center' gap={12}>
                      <Box
                        width={18}
                        height={18}
                        borderRadius={9}
                        borderWidth={2}
                        borderColor={selected ? colors.primary : colors.border}
                        alignItems='center'
                        justifyContent='center'
                      >
                        {selected && <Box width={8} height={8} borderRadius={4} bgColor={colors.primary} />}
                      </Box>
                      <Text fontSize={FontSize.MEDIUM} fontWeight={selected ? 'semibold' : 'normal'} color={colors.text}>
                        {opt.label}
                      </Text>
                    </Box>
                  </TouchableOpacity>
                  <Box height={1} bgColor={colors.border} />
                </Box>
              );
            })}

            {/* <Box flexDirection='row' gap={12} mt={16}>
              <Button onPress={() => { setTempPeriod('thisMonth'); }} 
                variant='custom' contentStyle={{ backgroundColor: colors.palette.white[900] }}
              >
                  <Text fontWeight='semibold' color={colors.primary}>
                    {t('reset', { defaultValue: 'Reset' })}
                  </Text>
              </Button>

              <Button
                onPress={() => {
                  onPeriodChange?.(tempPeriod);
                  if (!sheetRef.current) {
                    console.log('[TimeFilter] apply: sheetRef is null on dismiss');
                  }
                  sheetRef.current?.dismiss();
                }}
                variant='custom' contentStyle={{ backgroundColor: colors.primary }}
              >
                  <Text fontWeight='semibold' color={colors.onPrimary}>
                    {t('apply', { defaultValue: 'Apply' })}
                  </Text>
              </Button>
            </Box> */}
            <Box flexDirection='row' gap={16} mt={24}>
            <Button
              variant='text'
              text={t('reset', { defaultValue: 'Reset' })}
              style={{ flex: 1 }}
              contentStyle={{
                borderWidth: 1,
                borderColor: colors.primary,
              }}
              textStyle={{ color: colors.primary }}
              onPress={() => { setTempPeriod('thisMonth'); }}
            />
            <Button
              variant='text'
              text={t('apply', { defaultValue: 'Apply' })}
              style={{ flex: 1 }}
              contentStyle={{
                backgroundColor: colors.primary,
                paddingVertical: 11,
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
        </BottomSheetView>
      </BottomSheetModal>
    </Box>
  );
}


