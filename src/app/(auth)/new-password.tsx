import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
} from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button';
import { useTheme } from '@react-navigation/native';
import { router, useLocalSearchParams } from 'expo-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { useForgotPassword } from '@/features/auth/hooks/useForgotPassword';
import PasswordInput from '@/features/auth/components/PasswordInput';
import { Header } from '@/components/common/Header/HeaderBar';
import { FontSize } from '@/theme/fonts';
interface NewPasswordFormData {
  password: string;
  confirmPassword: string;
}

export default function NewPasswordScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('auth');
  const params = useLocalSearchParams();
  const insets = useSafeAreaInsets();

  const otpFromParams = params.otp as string;
  const emailFromParams = params.email as string;

  const { resetUserPassword, isResettingPassword, clearError } =
    useForgotPassword();

  const authSchema = z
    .object({
      password: z
        .string()
        .min(8, t('error.passwordError'))
        .refine(v => /^(?=.*[A-Z]).+$/g.test(v), {
          message: t('error.passwordUppercase'),
        })
        .refine(v => /^(?=.*[0-9]).+$/g.test(v), {
          message: t('error.passwordDigit'),
        })
        .refine(v => /^(?=.*[^a-zA-Z0-9]).+$/g.test(v), {
          message: t('error.passwordSymbol'),
        }),
      confirmPassword: z.string().min(8, t('error.passwordsNotMatch')),
    })
    .refine(data => data.password === data.confirmPassword, {
      message: t('error.passwordsNotMatch'),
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
      const result = await resetUserPassword({
        email: emailFromParams,
        otp: otpFromParams,
        newPassword: data.password,
      });

      if (result.success) {
        router.replace('/(auth)/login');
      } else {
        if (
          result.error?.toLowerCase().includes('otp') ||
          result.error?.toLowerCase().includes('invalid') ||
          result.error?.toLowerCase().includes('expired')
        ) {
          Alert.alert(t('error.otpInvalid'), result.error, [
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
        }

        // Set error to appropriate field
        const errorField: 'password' | 'confirmPassword' = result.error
          ?.toLowerCase()
          .includes('password')
          ? 'password'
          : 'confirmPassword';

        setError(errorField, {
          type: 'manual',
          message: result.error || t('error.resetPasswordFailed'),
        });
      }
    } catch (error: any) {
      setError('password', {
        type: 'manual',
        message: error.message || t('error.resetPasswordFailed'),
      });
    }
  };

  const handleInputFocus = (fieldName: 'password' | 'confirmPassword') => {
    clearErrors(fieldName);
    clearError();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <Box flex={1}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={0}
        >
          <Box flex={1} bgColor={colors.surface} >
            <Box pt={insets.top + 16}>
              <Header title={t('login.forgotPasswordScreen.title')} />
            </Box>

            <Box
              mt={28}
              flex={1}
              px={24}
              backgroundColor={colors.background}
              borderTopLeftRadius={24}
              borderTopRightRadius={24}
              pb={insets.bottom + 6}
            >
              <Box pt={32} p={4}>
                <Text fontSize={FontSize.EXTRA_EXTRA_LARGE} fontWeight='bold'>
                  {t('login.forgotPasswordScreen.createPassword')}
                </Text>
                <Text
                  fontSize={FontSize.MEDIUM}
                  color={colors.textSecondary}
                  style={{ marginTop: 8, lineHeight: 20 }}
                >
                  {t('login.forgotPasswordScreen.descriptionNewPassword')}
                </Text>
              </Box>
              <Box mt={32} flex={1}>
                <Box position='relative'>
                  <PasswordInput
                    control={control}
                    name='password'
                    label={t('login.forgotPasswordScreen.password')}
                    placeholder={t('login.forgotPasswordScreen.enterPassword')}
                    error={errors.password?.message}
                    onFocus={() => handleInputFocus('password')}
                    editable={!isResettingPassword}
                    autoComplete='new-password'
                    textContentType='newPassword'
                  />

                  <PasswordInput
                    control={control}
                    name='confirmPassword'
                    label={t('login.forgotPasswordScreen.confirmPassword')}
                    placeholder={t('login.forgotPasswordScreen.yourPassword')}
                    error={errors.confirmPassword?.message}
                    onFocus={() => handleInputFocus('confirmPassword')}
                    editable={!isResettingPassword}
                    autoComplete='new-password'
                    textContentType='newPassword'
                  />
                </Box>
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
                  disabled={
                    isResettingPassword || !otpFromParams || !emailFromParams
                  }
                  onPress={handleSubmit(handleContinue)}
                  textStyle={{
                    paddingVertical: 4,
                    fontSize: FontSize.LARGE,
                  }}
                />
              </Box>
            </Box>
          </Box>
        </KeyboardAvoidingView>
      </Box>
    </TouchableWithoutFeedback>
  );
}
