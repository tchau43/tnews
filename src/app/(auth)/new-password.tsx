import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TouchableOpacity } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button';
import { useTheme } from '@react-navigation/native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '@/components/common/Header/Header';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';

const authSchema = z
  .object({
    password: z.string().min(6, 'ⓘ Password must be at least 6 characters'),
    confirmPassword: z
      .string()
      .min(6, 'ⓘ Password must be at least 6 characters'),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'ⓘ Passwords do not match',
    path: ['confirmPassword'],
  });

export default function NewPasswordScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { colors } = useTheme();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(authSchema),
    defaultValues: { password: '', confirmPassword: '' },
    mode: 'onBlur',
  });

  const handleContinue = () => {
    router.replace('/(auth)/login');
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.surface,
      }}
    >
      <Box px={24} pt={16}>
        <Header title='Forgot Password' />
      </Box>
      <Box
        mt={28}
        flex={1}
        px={24}
        backgroundColor={colors.background}
        borderTopLeftRadius={24}
        borderTopRightRadius={24}
      >
        <Box pt={32} p={4}>
          <Text fontSize={20} fontWeight='bold'>
            Create New Password
          </Text>
          <Text
            fontSize={14}
            color={colors.textSecondary}
            style={{ marginTop: 8, lineHeight: 20 }}
          >
            Choose a strong new password for your account. Make sure it’s unique
            and different from your previous passwords to keep your account
            secure.
          </Text>
        </Box>
        <Box mt={32} flex={1}>
          <Box position='relative'>
            <Input
              as={TextField}
              control={control}
              name='password'
              label='Password'
              placeholder='Enter your password'
              error={errors.password?.message}
              innerInputWrapper={{
                borderRadius: 10,
                marginTop: 6,
              }}
              secureTextEntry={!showPassword}
              right={
                <TouchableOpacity onPress={() => setShowPassword(v => !v)}>
                  <Ionicons
                    name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                    size={20}
                    color={colors.text}
                  />
                </TouchableOpacity>
              }
            />
          </Box>

          <Box mt={24}>
            <Box style={{ position: 'relative' }}>
              <Input
                as={TextField}
                control={control}
                name='confirmPassword'
                label='Confirm Password'
                placeholder='Your password'
                error={errors.confirmPassword?.message}
                innerInputWrapper={{
                  borderRadius: 10,
                  marginTop: 6,
                }}
                secureTextEntry={!showConfirmPassword}
                right={
                  <TouchableOpacity
                    onPress={() => setShowConfirmPassword(v => !v)}
                  >
                    <Ionicons
                      name={
                        showConfirmPassword ? 'eye-outline' : 'eye-off-outline'
                      }
                      size={20}
                      color={colors.text}
                    />
                  </TouchableOpacity>
                }
              />
            </Box>
          </Box>
        </Box>

        <Box mb={6}>
          <Button
            text='Submit'
            variant='primary'
            rounded
            onPress={handleContinue}
            textStyle={{
              paddingVertical: 4,
              fontSize: 16,
            }}
          />
        </Box>
      </Box>
    </SafeAreaView>
  );
}
