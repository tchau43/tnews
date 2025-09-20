import React, { useCallback, useEffect, useRef, useState } from 'react';
import ChevronDown from '@/assets/icons/svg/ChevronDown';
import BottomSheet from '@/components/common/BottomSheet/BottomSheet';
import Button from '@/components/common/Button';
import RadioButton from '@/components/common/Button/RadioButton';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import { BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useTheme } from '@react-navigation/native';
import type { Control } from 'react-hook-form';
import { Controller, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity } from 'react-native';
import { LeaveType } from '../types';

interface LeaveTypeSelectorProps {
  control: Control<any>;
}

const LeaveTypeSelector: React.FC<LeaveTypeSelectorProps> = ({ control }) => {
  const { colors } = useTheme();
  const { t } = useTranslation('leaveRequest');
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const leaveTypeValue = useWatch({ control, name: 'type' });
  const [tempValue, setTempValue] = useState<LeaveType | null>(
    leaveTypeValue ?? null,
  );

  const LEAVE_TYPE_OPTIONS: LeaveType[] = [
    LeaveType.ALLDAY,
    LeaveType.MORNING,
    LeaveType.AFTERNOON,
  ];

  const openSheet = useCallback(() => bottomSheetRef.current?.present(), []);
  const closeSheet = useCallback(() => {
    bottomSheetRef.current?.dismiss();
  }, []);

  const handleChangeTempValue = useCallback((value: LeaveType) => {
    setTempValue(value);
  }, []);

  useEffect(() => {
    setTempValue(leaveTypeValue ?? null);
  }, [leaveTypeValue]);

  return (
    <Box>
      <Text
        fontSize={FontSize.MEDIUM}
        fontWeight='medium'
        color={colors.text}
        style={{ marginBottom: 6 }}
      >
        {t('createScreen.leaveType')} <Text color={colors.primary}>*</Text>
      </Text>

      <Controller
        control={control}
        name='type'
        render={({ field: { value, onChange } }) => (
          <>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: 48,
                paddingHorizontal: 12,
                borderWidth: 1,
                borderRadius: 6,
                borderColor: colors.border,
                backgroundColor: '#FFFFFF',
              }}
              onPress={openSheet}
              activeOpacity={0.7}
            >
              <Text
                fontSize={FontSize.LARGE}
                color={value ? colors.text : colors.placeholder}
                style={{ flex: 1 }}
              >
                {value
                  ? t(`types.${value as LeaveType}`)
                  : t('createScreen.placeholderLeaveType')}
              </Text>
              <ChevronDown size={20} color={colors.text} />
            </TouchableOpacity>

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
              onDismiss={() => {
                setTempValue(leaveTypeValue);
              }}
            >
              <Box
                backgroundColor='#fff'
                borderRadius={16}
                py={12}
                px={18}
                minWidth={220}
              >
                {LEAVE_TYPE_OPTIONS.map(option => (
                  <TouchableOpacity key={option} activeOpacity={0.7}>
                    <RadioButton
                      isSelected={option === tempValue}
                      label={t(`types.${option}`)}
                      onPress={() => {
                        handleChangeTempValue(option);
                      }}
                      style={{
                        paddingVertical: 14,
                        paddingHorizontal: 8,
                        borderRadius: 8,
                        marginBottom: 4,
                        paddingBottom: 16,
                        borderBottomWidth: 1,
                        borderColor: colors.border,
                      }}
                    />
                  </TouchableOpacity>
                ))}

                <Box flexDirection='row' gap={16} mt={24} pb={6}>
                  <Button
                    variant='text'
                    text={t('reset')}
                    style={{
                      flex: 1,
                    }}
                    contentStyle={{
                      borderWidth: 1,
                      borderColor: colors.palette.orange[1],
                    }}
                    textStyle={{ color: colors.palette.orange[1] }}
                    onPress={() => {
                      onChange(null);
                      closeSheet();
                    }}
                  />
                  <Button
                    variant='primary'
                    text={t('apply')}
                    rounded
                    style={{ flex: 1 }}
                    contentStyle={{
                      backgroundColor: colors.primary,
                      paddingVertical: 11,
                    }}
                    textStyle={{
                      fontSize: FontSize.LARGE,
                      fontWeight: 'semibold',
                      // color: colors.background,
                    }}
                    onPress={() => {
                      onChange(tempValue);
                      closeSheet();
                    }}
                  />
                </Box>
              </Box>
            </BottomSheet>
          </>
        )}
      />
    </Box>
  );
};

export default LeaveTypeSelector;
