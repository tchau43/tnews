import { Box } from '@/components/common/Layout/Box';
import { BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TIME_FILTERS } from '../types/types';
import type { TimeFilter } from '../types/types';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import Button from '@/components/common/Button';
import { FontSize } from '@/theme/fonts';
import TimeFilterRadioButton from './TimeFilterRadioButton';
import FilterLeftIcon from '@/assets/icons/FilterLeftIcon';
import { BottomSheet } from '@/components/common/BottomSheet/BottomSheet';

const TimeFilterButton = ({
  value,
  onChange,
}: {
  value: TimeFilter;
  onChange: (timeFilter: TimeFilter) => void;
}) => {
  const { t } = useTranslation('leaveRequest');
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const bottomSheetRef = useRef<BottomSheetModal>(null);

  const [tempValue, setTempValue] = useState<TimeFilter>(
    TIME_FILTERS['thisMonth'],
  );

  const openSheet = useCallback(() => bottomSheetRef.current?.present(), []);

  const closeSheet = useCallback(() => {
    bottomSheetRef.current?.dismiss();
  }, []);

  const handleReset = () => {
    onChange(TIME_FILTERS['thisMonth']);
    bottomSheetRef.current?.close();
  };
  const handleApply = () => {
    onChange(tempValue);
    bottomSheetRef.current?.close();
  };

  useEffect(() => {
    setTempValue(value);
  }, [value]);

  return (
    <Box>
      <Button
        variant='secondary'
        icon={<FilterLeftIcon />}
        text={t(`historyScreen.timeFilters.${value}`)}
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
            {(Object.keys(TIME_FILTERS) as TimeFilter[]).map(time => (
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
              text={t('historyScreen.reset')}
              style={{ flex: 1 }}
              contentStyle={{
                borderWidth: 1,
                borderColor: colors.palette.orange[1],
              }}
              textStyle={{ color: colors.palette.orange[1] }}
              onPress={handleReset}
            />
            <Button
              variant='text'
              text={t('historyScreen.apply')}
              style={{ flex: 1 }}
              contentStyle={{
                backgroundColor: colors.palette.orange[1],
                paddingVertical: 11,
              }}
              textStyle={{
                fontSize: FontSize.LARGE,
                fontWeight: '600',
                color: colors.background,
              }}
              onPress={handleApply}
            />
          </Box>
        </Box>
      </BottomSheet>
    </Box>
  );
};

export default TimeFilterButton;
