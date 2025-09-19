import React from 'react';
import { KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard } from 'react-native';
import Button from '@/components/common/Button';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import { router } from 'expo-router';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useForgotPassword } from '@/features/auth/hooks/useForgotPassword';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Header } from '@/components/common/Header/HeaderBar';

export default function ForgotPasswordScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('auth');
  const { bottom, top } = useSafeAreaInsets();

  const {
    sendForgotPasswordEmail,
    isSendingEmail,
    clearError,
  } = useForgotPassword();

  const schema = z.object({
    email: z.email(t('error.emailError')),
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
    mode: 'onBlur',
  });

  const handleContinue = async (data: { email: string }) => {
    clearErrors();
    clearError();

    try {
      const result = await sendForgotPasswordEmail(data);
      
      if (result.success) {
        router.push({
          pathname: '/(auth)/OTP',
          params: { email: data.email },
        });
      } else {
        setError('email', {
          type: 'manual',
          message: result.error || t('error.failedToSendEmail'),
        });
      }
    } catch (error: any) {
      setError('email', {
        type: 'manual',
        message: error.message || t('error.failedToSendEmail'),
      });
    }
  };

  const handleEmailFocus = () => {
    clearErrors('email');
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
          <Box bgColor={colors.surface} flex={1}>
            <Box pt={top + 16}>
              <Header title={t('login.forgotPasswordScreen.title')} />
            </Box>

            <Box
              mt={28}
              flex={1}
              backgroundColor={colors.background}
              px={24}
              borderTopLeftRadius={24}
              borderTopRightRadius={24}
              justifyContent="space-between" 
            >
              <Box>
                <Box pt={32} p={4}>
                  <Text fontSize={FontSize.EXTRA_EXTRA_LARGE} fontWeight='bold'>
                    {t('login.forgotPasswordScreen.enterEmail')}
                  </Text>
                  <Text
                    fontSize={FontSize.MEDIUM}
                    color={colors.textSecondary}
                    style={{ lineHeight: 22 }}
                  >
                    {t('login.forgotPasswordScreen.description')}
                  </Text>
                </Box>

                <Box mt={24}>
                  <Input
                    as={TextField}
                    control={control}
                    name='email'
                    label={t('login.forgotPasswordScreen.email')}
                    placeholder='johndoe@example.com'
                    keyboardType='email-address'
                    autoCapitalize='none'
                    autoCorrect={false}
                    autoComplete='email'
                    textContentType='emailAddress'
                    error={errors.email?.message}
                    innerInputWrapper={{ borderRadius: 10, marginTop: 6 }}
                    onFocus={handleEmailFocus}
                    editable={!isSendingEmail}
                  />
                </Box>
              </Box>

              {/* Button Section - luôn ở dưới với insets */}
              <Box pb={bottom + 6}>
                <Button
                  text={t('login.forgotPasswordScreen.continue')}
                  variant='primary'
                  onPress={handleSubmit(handleContinue)}
                  disabled={isSendingEmail}
                  rounded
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