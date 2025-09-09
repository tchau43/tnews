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
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Header } from '@/components/common/Header/Header';

const schema = z.object({
  email: z.string().email('ⓘ Please check the format and try again'),
});

export default function ForgotPasswordScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('common');
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  });

  const handleContinue = () => {
    router.push('/(auth)/OTP');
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
        backgroundColor={colors.background}
        px={24}
        borderTopLeftRadius={24}
        borderTopRightRadius={24}
      >
        <Box pt={32} p={4}>
          <Text fontSize={FontSize.EXTRA_EXTRA_LARGE} fontWeight='bold'>
            Enter Your Email
          </Text>
          <Text
            fontSize={14}
            color={colors.textSecondary}
            style={{ gap: 8, lineHeight: 22 }}
          >
            Please enter the email address associated with your account. We’ll
            send you a link to reset your password and regain access.
          </Text>
        </Box>
        <Box mt={24} flex={1}>
          <Input
            as={TextField}
            control={control}
            name='email'
            label='Email'
            placeholder='johndoe@example.com'
            keyboardType='email-address'
            autoCapitalize='none'
            error={errors.email?.message}
            innerInputWrapper={{ borderRadius: 10, marginTop: 6 }}
          />
        </Box>

        <Box mb={6}>
          <Button
            text={t('continue')}
            variant='primary'
            onPress={handleContinue}
            rounded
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
