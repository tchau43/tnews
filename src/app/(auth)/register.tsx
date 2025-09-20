import React from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';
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
import { FontSize } from '@/theme/fonts';
import { useTranslation } from 'react-i18next';
import KeyboardView from '@/components/common/KeyboardView';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useDiscordAuth } from '@/features/auth/hooks/useDiscordAuth';
import PasswordInput from '@/features/auth/components/PasswordInput';
import { ErrorText } from '@/features/auth/components/ErrorText';

export default function RegisterScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const router = useRouter();
  const { t } = useTranslation('auth');
  const { registerMutation, clearError, isRegisterLoading } = useAuth();

  const {
    loginWithDiscord,
    isUrlLoading: discordLoading,
    urlError: discordError,
  } = useDiscordAuth();

  const authSchema = z
    .object({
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
    defaultValues: { email: '', password: '', confirmPassword: '' },
    mode: 'onBlur',
  });

  const onSubmit = async (data: {
    email: string;
    password: string;
    confirmPassword: string;
  }) => {
    clearErrors();
    clearError();

    const { confirmPassword, ...payload } = data;

    try {
      await registerMutation.mutateAsync(payload);
    } catch (error: any) {
      const msg = error instanceof Error ? error.message : String(error ?? '');
      const errorField: 'email' | 'password' = /email/i.test(msg)
        ? 'email'
        : 'password';
      setError(errorField, {
        type: 'manual',
        message: msg,
      });
    }
  };

  const handleDiscordRegister = async () => {
    try {
      await loginWithDiscord();
    } catch (error: any) {
      console.error(error);
    }
  };

  const handleInputFocus = (
    fieldName: 'email' | 'password' | 'confirmPassword',
  ) => {
    clearErrors(fieldName);
    if (fieldName === 'email' || fieldName === 'password') {
      clearError();
    }
  };

  const isLoading = isRegisterLoading || discordLoading;

  return (
    <KeyboardView style={{ flex: 1 }} contentContainerStyle={{ flex: 1 }}>
      <Box flex={1} bgColor={colors.surface}>
        <Box
          pt={insets.top + 16}
          mb={10}
          px={24}
          backgroundColor={colors.surface}
        >
          <Box height={40}>
            <Text fontSize={FontSize.TITLE} fontWeight='bold'>
              {t('login.signup.title')}
            </Text>
          </Box>
          <Box height={48}>
            <Text fontSize={FontSize.MEDIUM}>
              {t('login.signup.description')}
            </Text>
          </Box>
        </Box>

        <Box
          borderTopLeftRadius={24}
          borderTopRightRadius={24}
          px={24}
          pt={32}
          backgroundColor={colors.background}
          flex={1}
          justifyContent='space-between'
        >
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps='handled'
          >
            <Box flex={1} backgroundColor={colors.background}>
              <Box>
                <Input
                  as={TextField}
                  control={control}
                  name='email'
                  label={t('login.signup.email')}
                  placeholder={t('login.signup.yourEmail')}
                  keyboardType='email-address'
                  autoCapitalize='none'
                  autoCorrect={false}
                  autoComplete='email'
                  textContentType='emailAddress'
                  error={errors.email?.message}
                  innerInputWrapper={{ borderRadius: 10, marginTop: 6 }}
                  onFocus={() => handleInputFocus('email')}
                  editable={!isLoading}
                />
                <PasswordInput
                  control={control}
                  name='password'
                  label={t('login.signup.password')}
                  placeholder={t('login.signup.yourPassword')}
                  error={errors.password?.message}
                  onFocus={() => handleInputFocus('password')}
                  editable={!isLoading}
                  autoComplete='new-password'
                  textContentType='newPassword'
                />

                <PasswordInput
                  control={control}
                  name='confirmPassword'
                  label={t('login.signup.confirmPassword')}
                  placeholder={t('login.signup.yourPassword')}
                  error={errors.confirmPassword?.message}
                  onFocus={() => handleInputFocus('confirmPassword')}
                  editable={!isLoading}
                  autoComplete='new-password'
                  textContentType='newPassword'
                />

                <Box mt={40}>
                  <Button
                    text={
                      isRegisterLoading
                        ? t('creating_account')
                        : t('login.signup.register')
                    }
                    variant='primary'
                    rounded
                    textStyle={{
                      fontSize: FontSize.LARGE,
                      fontWeight: '600',
                      paddingVertical: 4,
                    }}
                    onPress={handleSubmit(onSubmit)}
                  />
                </Box>
              </Box>
              <Box flex={1}>
                <Box mt={16} alignItems='center'>
                  <Text fontSize={FontSize.MEDIUM}>
                    {t('login.signup.byRegistering')}
                  </Text>
                  <Box
                    flexDirection='row'
                    alignItems='center'
                    justifyContent='center'
                  >
                    <TouchableOpacity
                      onPress={() => {
                        router.push('/account/terms-and-conditions');
                      }}
                    >
                      <Text color={colors.primary} fontWeight='semibold'>
                        {t('login.signup.termsAndConditions')}{' '}
                      </Text>
                    </TouchableOpacity>
                    <Text fontSize={FontSize.MEDIUM}>
                      {t('login.signup.and')}
                    </Text>
                    <TouchableOpacity
                      onPress={() => {
                        router.push('/account/privacy-policy');
                      }}
                    >
                      <Text color={colors.primary} fontWeight='semibold'>
                        {' '}
                        {t('login.signup.privacyPolicy')}
                      </Text>
                    </TouchableOpacity>
                  </Box>
                </Box>

                <Box mt={24}>
                  <Box flexDirection='row' alignItems='center'>
                    <Box
                      flex={1}
                      height={1}
                      backgroundColor={colors.rankPrimary}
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
                      backgroundColor={colors.rankPrimary}
                    />
                  </Box>

                  <Box alignItems='center' mt={16} mb={38}>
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
                      onPress={handleDiscordRegister}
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
                    <Box mt={12} px={16}>
                      <ErrorText>
                        {discordError.message || t('error.discordLoginFailed')}
                      </ErrorText>
                    </Box>
                  )}
                </Box>
              </Box>
            </Box>
            <Box
              alignItems='center'
              flexDirection='row'
              justifyContent='center'
              backgroundColor={colors.background}
              pb={insets.bottom + 6}
            >
              <Text fontSize={FontSize.MEDIUM} color={colors.textSecondary}>
                {t('login.signup.alreadyHaveAccount')}{' '}
              </Text>
              <TouchableOpacity onPress={() => router.replace('/(auth)/login')}>
                <Text
                  fontSize={FontSize.MEDIUM}
                  color={isLoading ? colors.textSecondary : colors.primary}
                  fontWeight='semibold'
                >
                  {t('login.signup.login')}
                </Text>
              </TouchableOpacity>
            </Box>
          </ScrollView>
        </Box>
      </Box>
    </KeyboardView>
  );
}
