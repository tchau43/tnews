import React, { useState } from 'react';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Alert, TouchableOpacity } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button';
import { useTheme } from '@react-navigation/native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '@/components/common/Header/Header';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';
import { useTranslation } from 'react-i18next';
import { useForgotPassword } from '@/features/auth/hooks/useForgotPassword';

interface NewPasswordFormData {
  password: string;
  confirmPassword: string;
}

export default function NewPasswordScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { colors } = useTheme();
  const { t } = useTranslation('auth');
  const params = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  
  const otpFromParams = params.otp as string;
  const emailFromParams = params.email as string;

  const {
    resetPasswordMutation,
    isResettingPassword,
    resetPasswordError,
    clearError,
  } = useForgotPassword();

  const authSchema = z
    .object({
      password: z.string().min(8, t('error.passwordError')),
      confirmPassword: z.string().min(8, t('error.confirmPasswordError')),
    })
    .refine(data => data.password === data.confirmPassword, {
      message: t('error.confirmPasswordError'),
      path: ['confirmPassword'],
    });

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
  } = useForm({
    resolver: zodResolver(authSchema),
    defaultValues: { password: '', confirmPassword: '' },
    mode: 'onBlur',
  });

  const handleContinue = async (data: NewPasswordFormData) => {
    clearErrors();
    clearError();

    try {
      await resetPasswordMutation.mutateAsync({
        email: emailFromParams,
        otp: otpFromParams,
        newPassword: data.password,
      });
    } catch (error: any) {
      let errorMessage = t('error.resetPasswordFailed');
      let errorField: 'password' | 'confirmPassword' = 'password';

      if (error.response?.status === 422) {
        const serverMessage = error.response?.data?.message || '';

        if (
          serverMessage.toLowerCase().includes('otp') ||
          serverMessage.toLowerCase().includes('token') ||
          serverMessage.toLowerCase().includes('code') ||
          serverMessage.toLowerCase().includes('invalid') ||
          serverMessage.toLowerCase().includes('expired')
        ) {
          errorMessage = t('error.otpInvalid');

          Alert.alert(t('error.otpInvalid'), t('error.otpInvalid'), [
            {
              text: 'OK',
              onPress: () => {
                router.push({
                  pathname: '/(auth)/OTP',
                  params: { email: emailFromParams },
                });
              },
            },
          ]);
          return;
        } else if (serverMessage.toLowerCase().includes('password')) {
          errorMessage = t('error.passwordTooWeak');
          errorField = 'password';
        } else {
          errorMessage = serverMessage || errorMessage;
        }
      } else if (error.response?.status === 404) {
        errorMessage = t('error.emailNotFound');

        return;
      } else if (error.response?.status === 400) {
        const serverMessage = error.response?.data?.message || '';

        if (
          serverMessage.toLowerCase().includes('otp') ||
          serverMessage.toLowerCase().includes('code')
        ) {
          errorMessage = t('error.otpInvalid');

          Alert.alert(t('error.otpInvalid'), errorMessage, [
            {
              text: 'OK',
              onPress: () => {
                router.push({
                  pathname: '/(auth)/OTP',
                  params: { email: emailFromParams },
                });
              },
            },
          ]);
          return;
        } else if (serverMessage.toLowerCase().includes('password')) {
          errorMessage = t('error.passwordTooWeak');
          errorField = 'password';
        } else {
          errorMessage = serverMessage || errorMessage;
        }
      } else if (error.response?.status === 429) {
        errorMessage = t('error.tryAgain');
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      setError(errorField, {
        type: 'manual',
        message: errorMessage,
      });
    }
  };

  const handleInputFocus = (fieldName: 'password' | 'confirmPassword') => {
    clearErrors(fieldName);
    clearError();
  };

  return (
    <Box flex={1} bgColor={colors.surface} pb={insets.bottom + 6}>
      <Box px={24} pt={16}>
        <Header title={t('login.forgotPasswordScreen.title')} />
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
            {t('login.forgotPasswordScreen.createPassword')}
          </Text>
          <Text
            fontSize={14}
            color={colors.textSecondary}
            style={{ marginTop: 8, lineHeight: 20 }}
          >
            {t('login.forgotPasswordScreen.descriptionNewPassword')}
          </Text>
        </Box>
        <Box mt={32} flex={1}>
          <Box position='relative'>
            <Input
              as={TextField}
              control={control}
              name='password'
              label={t('login.forgotPasswordScreen.password')}
              placeholder={t('login.forgotPasswordScreen.enterPassword')}
              error={errors.password?.message}
              innerInputWrapper={{
                borderRadius: 10,
                marginTop: 6,
              }}
              autoCapitalize='none'
              autoCorrect={false}
              autoComplete='new-password'
              textContentType='newPassword'
              secureTextEntry={!showPassword}
              onFocus={() => handleInputFocus('password')}
              editable={!isResettingPassword}
              right={
                <TouchableOpacity
                  onPress={() => setShowPassword(v => !v)}
                  disabled={isResettingPassword}
                >
                  <Ionicons
                    name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                    size={20}
                    color={
                      isResettingPassword ? colors.textSecondary : colors.text
                    }
                  />
                </TouchableOpacity>
              }
            />
          </Box>

          <Box mt={24}>
            <Input
              as={TextField}
              control={control}
              name='confirmPassword'
              label={t('login.forgotPasswordScreen.confirmPassword')}
              placeholder={t('login.forgotPasswordScreen.yourPassword')}
              error={errors.confirmPassword?.message}
              innerInputWrapper={{
                borderRadius: 10,
                marginTop: 6,
              }}
              autoCapitalize='none'
              autoCorrect={false}
              autoComplete='new-password'
              textContentType='newPassword'
              secureTextEntry={!showConfirmPassword}
              onFocus={() => handleInputFocus('confirmPassword')}
              editable={!isResettingPassword}
              right={
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(v => !v)}
                  disabled={isResettingPassword}
                >
                  <Ionicons
                    name={
                      showConfirmPassword ? 'eye-outline' : 'eye-off-outline'
                    }
                    size={20}
                    color={
                      isResettingPassword ? colors.textSecondary : colors.text
                    }
                  />
                </TouchableOpacity>
              }
            />
          </Box>

          {resetPasswordError &&
            !errors.password &&
            !errors.confirmPassword && (
              <Box mt={16} px={16}>
                <Text fontSize={12} color={colors.palette.red[500]}>
                  {resetPasswordError.message || t('error.resetPasswordFailed')}
                </Text>
              </Box>
            )}
        </Box>

        <Box mb={6}>
          <Button
            text={
              isResettingPassword
                ? t('resetting_password')
                : t('login.forgotPasswordScreen.submit')
            }
            variant='primary'
            rounded
            loading={isResettingPassword}
            disabled={isResettingPassword || !otpFromParams || !emailFromParams}
            onPress={handleSubmit(handleContinue)}
            textStyle={{
              paddingVertical: 4,
              fontSize: 16,
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}
