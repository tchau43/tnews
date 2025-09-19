import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button/Button';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';
import DiscordIcon from '@/assets/icons/DiscordIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useDiscordAuth } from '@/features/auth/hooks/useDiscordAuth';
import KeyboardView from '@/components/common/KeyboardView';
import PasswordInput from '@/features/auth/components/PasswordInput';
import { ErrorText } from '@/features/auth/components/ErrorText';
import { FontSize } from '@/theme/fonts';

export default function LoginScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const { t } = useTranslation('auth');
  const { bottom, top } = useSafeAreaInsets();

  const { loginMutation, clearError, isLoginLoading } = useAuth();

  const {
    loginWithDiscord,
    isUrlLoading: discordLoading,
    urlError: discordError,
  } = useDiscordAuth();

  const authSchema = z.object({
    email: z.email(t('error.emailError')),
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
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
  } = useForm({
    resolver: zodResolver(authSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onBlur',
  });

  const onSubmit = async (data: { email: string; password: string }) => {
    clearErrors();
    clearError();

    try {
      await loginMutation.mutateAsync(data);
    } catch (error: any) {
      setError('password', {
        type: 'manual',
        message: error.message,
      });
    }
  };

  const handleDiscordLogin = async () => {
    try {
      await loginWithDiscord();
    } catch (error: any) {
      console.error('Discord login error:', error);
    }
  };

  const handleInputFocus = (fieldName: 'email' | 'password') => {
    clearErrors(fieldName);
    if (fieldName === 'password') {
      clearError();
    }
  };

  const isLoading = isLoginLoading || discordLoading;

  return (
    <KeyboardView style={{ flex: 1 }} contentContainerStyle={{ flex: 1 }}>
      <Box flex={1} bgColor={colors.surface} >
        <Box pt={top + 16} pb={32} px={24} backgroundColor={colors.surface}>
          <Box mb={2} height={40}>
            <Text fontSize={FontSize.TITLE} fontWeight='bold'>
              {t('login.title')}
            </Text>
          </Box>
          <Box mt={2} height={48}>
            <Text color={colors.textSecondary} fontSize={FontSize.MEDIUM}>{t('login.description')}</Text>
          </Box>
        </Box>

        {/* Form Container */}
        <Box
          borderTopLeftRadius={24}
          borderTopRightRadius={24}
          backgroundColor={colors.background}
          flex={1}
          pb={bottom + 6}
        >
          {/* Email Input */}
          <Box mt={32} mb={16} px={24}>
            <Input
              as={TextField}
              control={control}
              name='email'
              label={t('login.email')}
              placeholder={t('login.enterEmail')}
              error={errors.email?.message}
              keyboardType='email-address'
              autoCapitalize='none'
              autoCorrect={false}
              autoComplete='email'
              textContentType='emailAddress'
              innerInputWrapper={{
                borderRadius: 10,
                marginTop: 6,
              }}
              onFocus={() => handleInputFocus('email')}
              editable={!isLoading}
            />
          </Box>

          {/* Password Input */}
          <Box px={24}>
            <PasswordInput
              control={control}
              name='password'
              label={t('login.password')}
              placeholder={t('login.password')}
              error={errors.password?.message}
              onFocus={() => handleInputFocus('password')}
              editable={!isLoading}
              autoComplete='current-password'
              textContentType='password'
            />
          </Box>

          {/* Forgot Password Link */}
          <Box alignItems='flex-end' mt={16} mb={40} px={24}>
            <TouchableOpacity
              onPress={() => router.push('/forgot-password')}
              
            >
              <Text
                fontSize={FontSize.MEDIUM}
                color={
                  isLoading ? colors.textSecondary : colors.primary
                }
                fontWeight='semibold'
              >
                {t('login.forgotPassword')}
              </Text>
            </TouchableOpacity>
          </Box>

          <Box px={24} height={52}>
            <Button
              text={isLoginLoading ? t('logging_in') : t('login.login')}
              variant='primary'
              rounded
              // loading={isLoginLoading}
              textStyle={{
                fontSize: FontSize.LARGE,
                fontWeight: '600',
                paddingVertical: 3,
              }}
              onPress={handleSubmit(onSubmit)}
            />
          </Box>

          {/* Discord Login Section */}
          <Box px={24} mt={24} mb={130} flex={1}>
            {/* Divider */}
            <Box flexDirection='row' alignItems='center' mb={16} h={18}>
              <Box
                flex={1}
                height={1}
                backgroundColor={colors.palette.greyscale[200]}
              />
              <Text
                fontSize={FontSize.MEDIUM}
                color={colors.textSecondary}
                style={{ marginHorizontal: 16 }}
              >
                {t('login.or')}
              </Text>
              <Box
                flex={1}
                height={1}
                backgroundColor={colors.palette.greyscale[200]}
              />
            </Box>

            {/* Discord Button */}
            <Box alignItems='center'>
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  height: 52,
                  borderRadius: 26,
                  borderWidth: 1,
                  borderColor: colors.border,
                  paddingHorizontal: 24,
                  width: '100%',
                  justifyContent: 'center',
                  marginTop: 4,
                  opacity: isLoading ? 0.6 : 1,
                }}
                activeOpacity={0.8}
                onPress={handleDiscordLogin}
                
              >
                <Box style={{ marginRight: 10 }}>
                  <DiscordIcon />
                </Box>
                <Text fontSize={FontSize.LARGE} fontWeight='semibold'>
                  {discordLoading
                    ? t('connecting')
                    : t('login.continueWithDiscord')}
                </Text>
              </TouchableOpacity>
            </Box>

            {discordError && (
              <Box mt={12} px={16} alignItems='center'>
                <ErrorText fontSize={FontSize.SMALL}>
                  {discordError.message || t('error.discordLoginFailed')}
                </ErrorText>
              </Box>
            )}
          </Box>

          {/* Register Link */}
          <Box
            alignItems='center'
            flexDirection='row'
            justifyContent='center'
            gap={4}
          >
            <Text fontSize={FontSize.MEDIUM} color={colors.textSecondary}>
              {t('login.noAccount')}{' '}
            </Text>
            <TouchableOpacity
              onPress={() => router.replace('/register')}
            >
              <Text
                fontSize={FontSize.MEDIUM}
                color={
                  isLoading ? colors.textSecondary : colors.primary
                }
                fontWeight='semibold'
              >
                {t('login.register')}
              </Text>
            </TouchableOpacity>
          </Box>
        </Box>
      </Box>
    </KeyboardView>
  );
}
