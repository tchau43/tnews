import React from 'react';
import { useTheme } from '@react-navigation/native';
import type { Control, FieldValues, Path } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import { useState } from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import ChevronDown from '@/assets/icons/svg/ChevronDown';
import { DatePickerModal } from '@/components/common/DatePickerModal';
import { FontSize } from '@/theme/fonts';
import dayjs from 'dayjs';

type DateInputProps<T extends FieldValues> = {
  control: Control<T>;
  label: string;
  name: Path<T>;
  error?: string;
  minDate?: string;
  maxDate?: string;
};

export function DatePicker<T extends FieldValues>({
  control,
  label,
  name,
  error,
  minDate,
  maxDate,
}: DateInputProps<T>) {
  const { colors } = useTheme();
  const [showPicker, setShowPicker] = useState(false);

  return (
    <Box>
      <Text
        fontSize={FontSize.MEDIUM}
        fontWeight='medium'
        color={colors.text}
        style={{ marginBottom: 6 }}
      >
        {label} <Text color={colors.primary}>*</Text>
      </Text>

      <Controller
        control={control}
        name={name}
        render={({ field: { value, onChange } }) => (
          <>
            <TouchableOpacity
              style={[
                styles.inputContainer,
                {
                  borderColor: colors.border,
                  backgroundColor: colors.background,
                },
              ]}
              onPress={() => setShowPicker(true)}
              activeOpacity={0.7}
            >
              <Text
                fontSize={FontSize.LARGE}
                color={value ? colors.text : colors.placeholder}
                style={{ flex: 1 }}
              >
                {value ? dayjs(value).format('DD/MM/YYYY') : 'DD/MM/YYYY'}
              </Text>
              <ChevronDown size={20} color={colors.text} />
            </TouchableOpacity>

            <DatePickerModal
              visible={showPicker}
              minDate={minDate}
              maxDate={maxDate}
              onClose={() => setShowPicker(false)}
              selectedDate={value}
              onDateSelect={date => {
                onChange(date);
                setShowPicker(false);
              }}
            />
          </>
        )}
      />

      {error && (
        <Text
          fontSize={FontSize.SMALL}
          color={colors.error}
          style={{ marginTop: 4 }}
        >
          {error}
        </Text>
      )}
    </Box>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 48,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 6,
  },
});
