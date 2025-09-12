import React, { useState, useEffect } from 'react';
import { TouchableOpacity, Alert } from 'react-native';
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
import { FontSize } from '@/theme/fonts';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSignUp } from '@/features/auth/hooks/useSignUp';

export default function RegisterScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { t } = useTranslation('auth');
  const insets = useSafeAreaInsets();
  const { register, isPending, error, success, clearError } = useSignUp();
  const authSchema = z
    .object({
      email: z.string().email(t('error.emailError')),
      password: z.string().min(6, t('error.passwordError')),
      confirmPassword: z.string().min(6, t('error.passwordError')),
    })
    .refine(data => data.password === data.confirmPassword, {
      message: t('error.confirmPasswordError'),
      path: ['confirmPassword'],
    });

  const {
    control,
    handleSubmit,
    formState: { errors },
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
    const { confirmPassword, ...payload } = data;

    const result = await register(payload);

    if (!result.success) {
      // Hiện thông báo lỗi
      console.log('Đăng ký thất bại:', result.error);

      Alert.alert(
        t('error.registerFailed') || 'Đăng ký thất bại',
        result.error || 'Vui lòng kiểm tra lại thông tin đăng ký',
        [{ text: 'OK', onPress: clearError }],
      );
    }
  };

  // Clear error khi user bắt đầu nhập lại
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        clearError();
      }, 5000); // Auto clear error sau 5s

      return () => clearTimeout(timer);
    }
  }, [error, clearError]);

  return (
    <Box flex={1} bgColor={colors.surface} pt={insets.top} pb={insets.bottom}>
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
        backgroundColor={colors.background}
        flex={1}
      >
        {/* Hiển thị error message */}
        {error && (
          <Box
            mx={24}
            mt={16}
            p={12}
            backgroundColor={colors.palette.red?.[50]}
            borderRadius={8}
          >
            <Text fontSize={14} color={colors.palette.red?.[500]}>
              {error}
            </Text>
          </Box>
        )}

        <Box mt={error || success ? 16 : 32} mb={16} px={24}>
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
            onFocus={clearError} // Clear error khi focus
          />
        </Box>

        <Box px={24}>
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
            onFocus={clearError} // Clear error khi focus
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

        <Box px={24} mt={16}>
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
            onFocus={clearError} // Clear error khi focus
            right={
              <TouchableOpacity onPress={() => setShowConfirmPassword(v => !v)}>
                <Ionicons
                  name={showConfirmPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color={colors.text}
                />
              </TouchableOpacity>
            }
          />
        </Box>

        <Box px={24} height={52} mt={40}>
          <Button
            text={t('login.signup.register')}
            variant='primary'
            rounded
            disabled={isPending}
            loading={isPending}
            textStyle={{ fontSize: 16, fontWeight: '600', paddingVertical: 4 }}
            onPress={handleSubmit(onSubmit)}
          />
        </Box>

        <Box px={24} mt={16} alignItems='center'>
          <Text fontSize={FontSize.MEDIUM}>
            {t('login.signup.byRegistering')}
          </Text>
          <Box flexDirection='row' alignItems='center' justifyContent='center'>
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
        <Box px={24} mt={24} mb={58} flex={1}>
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
                opacity: isPending ? 0.6 : 1,
              }}
              activeOpacity={0.8}
              disabled={isPending}
              onPress={() => {
                router.push('/');
              }}
            >
              <Box style={{ marginRight: 10 }}>
                <DiscordIcon />
              </Box>
              <Text fontSize={16} fontWeight='semibold'>
                {t('login.continueWithDiscord')}
              </Text>
            </TouchableOpacity>
          </Box>
        </Box>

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
          <TouchableOpacity onPress={() => router.replace('/login')}>
            <Text fontSize={14} color={colors.primary} fontWeight='semibold'>
              {t('login.signup.login')}
            </Text>
          </TouchableOpacity>
        </Box>
      </Box>
    </Box>
  );
}
