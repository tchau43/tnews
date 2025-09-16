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
import { FontSize } from '@/theme/fonts';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { ScrollView } from 'react-native';
import KeyboardView from '@/components/common/KeyboardView';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useDiscordAuth } from '@/features/auth/hooks/useDiscordAuth';

export default function RegisterScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { t } = useTranslation('auth');
  const { registerMutation, clearError, isRegisterLoading } = useAuth();

  const {
    loginWithDiscord,
    isUrlLoading: discordLoading,
    urlError: discordError,
  } = useDiscordAuth();

  const authSchema = z
    .object({
      email: z.string().email(t('error.emailError')),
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
      let errorMessage = t('error.registerFailed');
      let errorField: 'email' | 'password' = 'password';


      if (error.response?.status === 409 || error.response?.status === 400) {
        const serverMessage = error.response?.data?.message || '';
        

        if (
          serverMessage.toLowerCase().includes('email') && (
            serverMessage.toLowerCase().includes('already') ||
            serverMessage.toLowerCase().includes('exists') ||
            serverMessage.toLowerCase().includes('taken') ||
            serverMessage.toLowerCase().includes('đã tồn tại') ||
            serverMessage.toLowerCase().includes('duplicate')
          )
        ) {
          errorMessage = t('error.emailInUse');
          errorField = 'email';
        } else if (serverMessage.toLowerCase().includes('email')) {
          errorMessage = t('error.emailError');
          errorField = 'email';
        } else if (serverMessage.toLowerCase().includes('password')) {
          errorMessage = t('error.passwordTooWeak');
          errorField = 'password';
        } else if (serverMessage) {
          errorMessage = serverMessage;
        }
      } else if (error.response?.status === 422) {
        const serverMessage = error.response?.data?.message || '';
        
        if (serverMessage.toLowerCase().includes('email')) {
          if (
            serverMessage.toLowerCase().includes('format') ||
            serverMessage.toLowerCase().includes('invalid')
          ) {
            errorMessage = t('error.emailError');
            errorField = 'email';
          } else if (
            serverMessage.toLowerCase().includes('exists') ||
            serverMessage.toLowerCase().includes('taken')
          ) {
            errorMessage = t('error.emailInUse');
            errorField = 'email';
          }
        } else {
          errorMessage = serverMessage || t('error.invalidData');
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
    <KeyboardView style={{ flex: 1 }}>
      <Box flex={1} bgColor={colors.surface} pt={insets.top}>
        <Box mt={16} mb={10} px={24} backgroundColor={colors.surface}>
          <Box height={40}>
            <Text fontSize={24} fontWeight='bold'>
              {t('login.signup.title')}
            </Text>
          </Box>
          <Box height={48}>
            <Text fontSize={14}>{t('login.signup.description')}</Text>
          </Box>
        </Box>

        <Box
          borderTopLeftRadius={24}
          borderTopRightRadius={24}
          px={24}
          pt={32}
          pb={insets.bottom + 6}
          backgroundColor={colors.background}
          flex={1}
        >
          <Box justifyContent='space-between'>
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
            <Input
            as={TextField}
            control={control}
            name='password'
            label={t('login.signup.password')}
            placeholder={t('login.signup.yourPassword')}
            error={errors.password?.message}
            innerInputWrapper={{
              borderRadius: 10,
              marginTop: 6,
            }}
            secureTextEntry={!showPassword}
            autoComplete='new-password'
            textContentType='newPassword'
            onFocus={() => handleInputFocus('password')}
            editable={!isLoading}
            right={
              <TouchableOpacity
                disabled={isLoading}
                onPress={() => setShowPassword(v => !v)}
              >
                <Ionicons
                  name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                />
                  color={isLoading ? colors.textSecondary : colors.text}
              </TouchableOpacity>
              }
            />

            <Input
            as={TextField}
            control={control}
            name='confirmPassword'
            label={t('login.signup.confirmPassword')}
            placeholder={t('login.signup.yourPassword')}
            error={errors.confirmPassword?.message}
            innerInputWrapper={{
              borderRadius: 10,
              marginTop: 6,
            }}
            secureTextEntry={!showConfirmPassword}
            autoComplete='new-password'
            textContentType='newPassword'
            onFocus={() => handleInputFocus('confirmPassword')}
            editable={!isLoading}
            right={
                onPress={() => setShowConfirmPassword(v => !v)}
                disabled={isLoading}
              <TouchableOpacity
              >
                <Ionicons
                  color={isLoading ? colors.textSecondary : colors.text}
                  size={20}
                  name={showConfirmPassword ? 'eye-outline' : 'eye-off-outline'}
                />
              </TouchableOpacity>
            }
            />
          </Box>

          <Box mt={40}>
            <Button
            text={
              isRegisterLoading
                ? t('creating_account')
                : t('login.signup.register')
            }
            variant='primary'
            rounded
            loading={isRegisterLoading}
            disabled={isLoading}
            textStyle={{ fontSize: 16, fontWeight: '600', paddingVertical: 4 }}
            onPress={handleSubmit(onSubmit)}
            />
          </Box>

          <Box mt={16} alignItems='center'>
            <Text fontSize={FontSize.MEDIUM}>
              {t('login.signup.byRegistering')}
            </Text>
          <Box flexDirection='row' alignItems='center' justifyContent='center'>
            <TouchableOpacity
              onPress={() => router.push('/account/terms-and-conditions')}
              disabled={isLoading}
            >
              <Text
                color={
                  isLoading ? colors.textSecondary : colors.palette.blue[500]
                }
                fontWeight='semibold'
              >
                {t('login.signup.termsAndConditions')}{' '}
              </Text>
            </TouchableOpacity>
            <Text fontSize={FontSize.MEDIUM}>{t('login.signup.and')}</Text>
            <TouchableOpacity
              onPress={() => router.push('/account/privacy-policy')}
              disabled={isLoading}
            >
              <Text
                color={
                  isLoading ? colors.textSecondary : colors.palette.blue[500]
                }
                fontWeight='semibold'
              >
                {' '}
                {t('login.signup.privacyPolicy')}
              </Text>
            </TouchableOpacity>
          </Box>
        </Box>
            <Box
              flexDirection='row'
              alignItems='center'
              justifyContent='center'
            >
              <TouchableOpacity onPress={() => {}}>
                <Text color={colors.palette.blue[500]} fontWeight='semibold'>
                  {t('login.signup.termsAndConditions')}{' '}
                </Text>
              </TouchableOpacity>
              <Text fontSize={FontSize.MEDIUM}>{t('login.signup.and')}</Text>
              <TouchableOpacity onPress={() => {}}>
                <Text color={colors.palette.blue[500]} fontWeight='semibold'>
                  {' '}
                  {t('login.signup.privacyPolicy')}
                </Text>
              </TouchableOpacity>
            </Box>
          </Box>
          {/* Discord Login */}
          <Box mt={24} mb={38}>
            <Box flexDirection='row' alignItems='center'>
              <Box
                flex={1}
                height={1}
                backgroundColor={colors.palette.greyscale[200]}
              />
              <Text
                fontSize={14}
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
              disabled={isLoading}
              onPress={handleDiscordRegister}
            >
              <Box style={{ marginRight: 10 }}>
                <DiscordIcon />
              </Box>
              <Text fontSize={16} fontWeight='semibold'>
                {discordLoading
                  ? t('connecting')
                  : t('login.continueWithDiscord')}
              </Text>
            </TouchableOpacity>
          </Box>

          {/* Discord Error Display */}
          {discordError && (
            <Box mt={12} px={16}>
              <Text fontSize={12} color={colors.palette.red[500]} >
                {discordError.message || t('error.discordLoginFailed')}
              </Text>
            </Box>
          )}
        </Box>

        {/* Login Link */}
        <Box
          alignItems='center'
          mb={6}
          flexDirection='row'
          justifyContent='center'
          gap={4}
        >
          <Text fontSize={14} color={colors.textSecondary}>
            {t('login.signup.alreadyHaveAccount')}{' '}
          </Text>
          <TouchableOpacity
            onPress={() => router.replace('/(auth)/login')}
            disabled={isLoading}
          >
            <Text
              fontSize={14}
              color={isLoading ? colors.textSecondary : colors.primary}
              fontWeight='semibold'
            >
              {t('login.signup.login')}
            </Text>
            </TouchableOpacity>
        </Box>
      </Box>
    </KeyboardView>
  );
}