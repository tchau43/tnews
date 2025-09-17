import { useTheme } from '@react-navigation/native';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { useState } from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import ChevronDown from '@/assets/icons/svg/ChevronDown';
import { DatePickerModal } from '@/components/common/DatePickerModal';
import { formatDate } from '../utils/date';

type DateInputProps<T extends FieldValues> = {
  control: Control<T>;
  label: string;
  name: Path<T>;
  error?: string;
};

export function DatePicker<T extends FieldValues>({
  control,
  label,
  name,
  error,
}: DateInputProps<T>) {
  const { colors } = useTheme();
  const [showPicker, setShowPicker] = useState(false);

  return (
    <Box>
      <Text
        fontSize={14}
        fontWeight='medium'
        color={colors.text}
        style={{ marginBottom: 6 }}
      >
        {label} <Text color='#DF1C41'>*</Text>
      </Text>

      <Controller
        control={control}
        name={name}
        render={({ field: { value, onChange } }) => (
          <>
            <TouchableOpacity
              style={[styles.inputContainer, { borderColor: colors.border }]}
              onPress={() => setShowPicker(true)}
              activeOpacity={0.7}
            >
              <Text
                fontSize={16}
                color={value ? colors.text : colors.placeholder}
                style={styles.inputText}
              >
                {value ? formatDate(value) : 'DD/MM/YYYY'}
              </Text>
              <ChevronDown size={20} color={colors.text} />
            </TouchableOpacity>

            <DatePickerModal
              visible={showPicker}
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
        <Text fontSize={12} color='red' style={{ marginTop: 4 }}>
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
    backgroundColor: '#FFFFFF',
  },
  inputText: { flex: 1 },
});
