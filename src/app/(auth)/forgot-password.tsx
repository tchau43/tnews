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

export default function ForgotPasswordScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('auth');
  const insets = useSafeAreaInsets();
  const { sendForgotPasswordEmail, isLoading } =
    useForgotPassword();
  const schema = z.object({
    email: z.email(t('error.emailError')),
  });
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  });

  const handleContinue = async (data: { email: string }) => {
    const result = await sendForgotPasswordEmail(data);

    if (result.success) {
      router.push({
        pathname: '/(auth)/OTP',
        params: { email: data.email },
      });
    }
  };

  return (
    <Box flex={1} bgColor={colors.surface} pt={insets.top} pb={insets.bottom}>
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
            error={errors.email?.message}
            innerInputWrapper={{ borderRadius: 10, marginTop: 6 }}
          />
        </Box>

        <Box mb={6}>
          <Button
            text={t('login.forgotPasswordScreen.continue')}
            variant='primary'
            onPress={handleSubmit(handleContinue)}
            loading={isLoading}
            disabled={isLoading}
            rounded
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
