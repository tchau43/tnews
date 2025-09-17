import Button from '@/components/common/Button';
import { Text } from '@/components/common/Text/Text';
import { Box } from '@/components/common/Layout/Box';
import { router } from 'expo-router';
import React from 'react';
import { FontSize } from '@/theme/fonts';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Header } from '@/components/common/Header/Header';
import { useForgotPassword } from '@/features/auth/hooks/useForgotPassword';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import KeyboardView from '@/components/common/KeyboardView';


export default function ForgotPasswordScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('auth');
  const { top, bottom } = useSafeAreaInsets();
  

  const {
    sendForgotPasswordMutation,
    isSendingEmail,
    sendEmailError,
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
      await sendForgotPasswordMutation.mutateAsync(data);

      router.push({
        pathname: '/(auth)/OTP',
        params: { email: data.email },
      });
    } catch (error: any) {
      let errorMessage = t('error.failedToSendEmail');

      if (error.response?.status === 404) {
        errorMessage = t('error.emailNotFound');
      } else if (error.response?.status === 429) {
        errorMessage = t('error.tryAgain');
      } else if (error.response?.status === 400) {
        const serverMessage = error.response?.data?.message || '';
        if (serverMessage.toLowerCase().includes('email')) {
          errorMessage = t('error.emailError');
        } else {
          errorMessage = serverMessage || errorMessage;
        }
      } else if (error.response?.status === 422) {
        const serverMessage = error.response?.data?.message || '';
        if (serverMessage.toLowerCase().includes('email')) {
          errorMessage = t('error.emailError');
        } else {
          errorMessage = serverMessage || t('error.invalidData');
        }
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      setError('email', {
        type: 'manual',
        message: errorMessage,
      });
    }
  };

  const handleEmailFocus = () => {
    clearErrors('email');
    clearError();
  };

  return (
    <KeyboardView style={{ flex: 1 }} contentContainerStyle={{ flex: 1 }}>
      <Box bgColor={colors.surface} flex={1}>
        <Box px={24} pt={16}>
          <Header title={t('login.forgotPasswordScreen.title')} />
        </Box>

        <Box
          mt={28}
          flex={1}
          backgroundColor={colors.background}
          px={24}
          borderTopLeftRadius={24}
          borderTopRightRadius={24}
          pb={bottom + 6}
        >
          <Box pt={32} p={4}>
            <Text fontSize={FontSize.EXTRA_EXTRA_LARGE} fontWeight='bold'>
              {t('login.forgotPasswordScreen.enterEmail')}
            </Text>
            <Text
              fontSize={14}
              color={colors.textSecondary}
              style={{ lineHeight: 22 }}
            >
              {t('login.forgotPasswordScreen.description')}
            </Text>
          </Box>

          <Box mt={24} flex={1}>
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

          <Box bgColor={colors.background}>
            <Button
              text={t('login.forgotPasswordScreen.continue')}
              variant='primary'
              onPress={handleSubmit(handleContinue)}
              disabled={isSendingEmail}
              rounded
              textStyle={{
                paddingVertical: 4,
                fontSize: 16,
              }}
            />
          </Box>

          {sendEmailError && !errors.email && (
            <Box mb={16} px={16}>
              <Text fontSize={12} color={colors.palette.red[500]}>
                {sendEmailError.message || t('error.failedToSendEmail')}
              </Text>
            </Box>
          )}
        </Box>
      </Box>
    </KeyboardView>
  );
}
