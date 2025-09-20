import { Box } from '@/components/common/Layout/Box';
import { BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TimeFilter } from '../types';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import Button from '@/components/common/Button';
import { FontSize } from '@/theme/fonts';
import TimeFilterRadioButton from './TimeFilterRadioButton';
import FilterLeftIcon from '@/assets/icons/FilterLeftIcon';
import BottomSheet from '@/components/common/BottomSheet/BottomSheet';
import { TimeFilterTranslationKeyMap } from '../constants';

const TimeFilterButton = ({
  value,
  onChange,
}: {
  value: TimeFilter;
  onChange: (TimeFilter: TimeFilter) => void;
}) => {
  const { t } = useTranslation('leaveRequest', { keyPrefix: 'historyScreen' });
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const bottomSheetRef = useRef<BottomSheetModal>(null);

  const [tempValue, setTempValue] = useState<TimeFilter>(TimeFilter.THIS_MONTH);

  const openSheet = useCallback(() => bottomSheetRef.current?.present(), []);

  const closeSheet = useCallback(() => {
    bottomSheetRef.current?.dismiss();
  }, []);

  const handleReset = () => {
    setTempValue(TimeFilter.THIS_MONTH);
    onChange(TimeFilter.THIS_MONTH);
    closeSheet();
  };
  const handleApply = () => {
    onChange(tempValue);
    closeSheet();
  };

  useEffect(() => {
    setTempValue(value);
  }, [value]);

  return (
    <>
      <Button
        variant='text'
        icon={<FilterLeftIcon />}
        text={t(`timeFilters.${TimeFilterTranslationKeyMap[value]}`)}
        contentStyle={{
          backgroundColor: colors.background,
          borderWidth: 1,
          borderColor: colors.border,
          paddingVertical: 4,
          paddingHorizontal: 12,
        }}
        textStyle={{
          color: colors.text,
          fontSize: FontSize.MEDIUM,
          fontWeight: 'medium',
        }}
        onPress={openSheet}
      />

      <BottomSheet
        ref={bottomSheetRef}
        backdropComponent={props => (
          <BottomSheetBackdrop
            {...props}
            appearsOnIndex={0}
            disappearsOnIndex={-1}
            pressBehavior='close'
          />
        )}
      >
        <Box px={24} pt={11} pb={insets.bottom}>
          <Box py={16}>
            {(Object.values(TimeFilter) as TimeFilter[]).map(time => (
              <TimeFilterRadioButton
                key={time}
                time={time}
                isSelected={time === tempValue}
                onSelect={() => setTempValue(time)}
              />
            ))}
          </Box>

          <Box flexDirection='row' gap={16} mt={24}>
            <Button
              variant='text'
              text={t('reset')}
              style={{ flex: 1 }}
              contentStyle={{
                borderWidth: 1,
                borderColor: colors.palette.orange[1],
              }}
              textStyle={{ color: colors.palette.orange[1] }}
              onPress={handleReset}
            />
            <Button
              variant={'primary'}
              text={t('apply')}
              style={{ flex: 1 }}
              contentStyle={{
                backgroundColor: colors.primary,
              }}
              textStyle={{
                fontSize: FontSize.LARGE,
                fontWeight: 'semibold',
              }}
              onPress={handleApply}
            />
          </Box>
        </Box>
      </BottomSheet>
    </>
  );
};

export default TimeFilterButton;
