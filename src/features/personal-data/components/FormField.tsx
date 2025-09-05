import React from 'react';
import type { KeyboardTypeOptions } from 'react-native';
import type { ComponentProps } from 'react';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';
import type { Control, FieldValues, Path } from 'react-hook-form';

export interface FormFieldProps<FV extends FieldValues> {
  control: Control<FV>;
  name: Path<FV>;
  label: string;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  inputProps?: Partial<ComponentProps<typeof TextField>>;
}

export function FormField<FV extends FieldValues>(props: FormFieldProps<FV>) {
  const { colors } = useTheme();
  const { control, name, label, placeholder, keyboardType, inputProps } = props;

  return (
    <Box gap={0}>
      <Text fontSize={FontSize.MEDIUM} color={colors.text}>
        {label}
      </Text>
      <Input
        as={TextField}
        control={control}
        name={name}
        placeholder={placeholder}
        keyboardType={keyboardType}
        innerInputWrapper={{
          backgroundColor: colors.background,
          marginTop: -16,
          borderRadius: 16,
        }}
        {...inputProps}
      />
    </Box>
  );
}
