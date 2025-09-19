import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import type { Control, FieldPath, FieldValues } from 'react-hook-form';
import { useTheme } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';


interface PasswordInputProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label?: string;
  placeholder?: string;
  error?: string;
  onFocus?: () => void;
  editable?: boolean;
  autoComplete?: 'current-password' | 'new-password';
  textContentType?: 'password' | 'newPassword';
}

export default function PasswordInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  error,
  onFocus,
  editable = true,
  autoComplete = 'current-password',
  textContentType = 'password',
}: PasswordInputProps<T>) {
  const [showPassword, setShowPassword] = useState(false);
  const { colors } = useTheme();
  const isLoading = !editable;

  return (
    <Input
      as={TextField}
      control={control}
      name={name}
      label={label}
      placeholder={placeholder}
      error={error}
      innerInputWrapper={{
        borderRadius: 10,
        marginTop: 6,
      }}
      secureTextEntry={!showPassword}
      autoComplete={autoComplete}
      textContentType={textContentType}
      autoCapitalize="none"
      autoCorrect={false}
      onFocus={onFocus}
      editable={editable}
      right={
        <TouchableOpacity
          onPress={() => setShowPassword(v => !v)}
          disabled={isLoading}
        >
          <Ionicons
            name={showPassword ? 'eye-outline' : 'eye-off-outline'}
            size={20}
            color={isLoading ? colors.textSecondary : colors.text}
          />
        </TouchableOpacity>
      }
    />
  );
}