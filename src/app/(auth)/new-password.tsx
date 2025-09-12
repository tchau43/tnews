import React, { useState } from 'react';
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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useForgotPassword } from '@/features/auth/hooks/useForgotPassword';
import { resetPassword } from '@/features/auth/api/authApi';

interface NewPasswordFormData {
  password: string;
  confirmPassword: string;
}

export default function NewPasswordScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { colors } = useTheme();
  const { t } = useTranslation('auth');
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();
  const otpFromParams = params.otp as string;
  const emailFromParams = params.email as string;
  const [isLoading, setIsLoading] = useState(false);

  console.log('=== NEW PASSWORD SCREEN INIT ===');
  console.log('All params received:', params);
  console.log('OTP from params:', otpFromParams);
  console.log('Email from params raw:', params.email);
  console.log('Email from params casted:', emailFromParams);

  const { resetUserPassword, error, clearError } = useForgotPassword();

  const authSchema = z
    .object({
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
    defaultValues: { password: '', confirmPassword: '' },
  });

  const handleContinue = async (data: NewPasswordFormData) => {
  console.log('=== HANDLE CONTINUE CALLED ===');
  console.log('Form data:', data);
  console.log('OTP from params:', otpFromParams);

  if (otpFromParams) {
    console.log('About to call resetPassword...');

    // Lấy email từ params
    const emailFromParams = params.email as string;
    console.log('Email from params:', emailFromParams);

    if (!emailFromParams) {
      Alert.alert('Lỗi', 'Không tìm thấy email. Vui lòng thử lại từ đầu.');
      router.replace('/(auth)/forgot-password');
      return;
    }

    // Gọi API resetPassword
    try {
      setIsLoading(true);

      const response = await resetPassword({
        email: emailFromParams,
        otp: otpFromParams,
        newPassword: data.password,
      });

      console.log('Reset password response:', response);

      if (response.statusCode === 200 || response.statusCode === 0) {
        Alert.alert('Thành công', 'Mật khẩu đã được thay đổi thành công!', [
          { text: 'OK', onPress: () => router.replace('/(auth)/login') },
        ]);
      } else {
        throw new Error(response.message || 'Đặt lại mật khẩu thất bại');
      }
      
    } catch (error: any) {
      console.error('Reset password error:', error);
      console.error('Error status:', error.response?.status);
      console.error('Error data:', error.response?.data);

      if (error.response?.status === 422) {
        const errorData = error.response?.data;
        const errorMessage = errorData?.message || '';
        
        // Kiểm tra nếu lỗi liên quan đến OTP
        if (errorMessage.toLowerCase().includes('otp') || 
            errorMessage.toLowerCase().includes('token') ||
            errorMessage.toLowerCase().includes('code') ||
            errorMessage.toLowerCase().includes('invalid') ||
            errorMessage.toLowerCase().includes('expired')) {
          
          // ← OTP SAI HOẶC HẾT HẠN - QUAY VỀ FORGOT PASSWORD
          Alert.alert(
            'OTP không hợp lệ', 
            'Mã OTP không đúng hoặc đã hết hạn. Vui lòng thử lại từ đầu.', 
            [
              {
                text: 'Thử lại',
                onPress: () => router.replace('/(auth)/forgot-password')
              }
            ]
          );
        } else {
          // Lỗi khác (có thể password validation)
          Alert.alert('Lỗi', errorMessage);
        }
      } else {
        // Lỗi network hoặc server khác
        const errorMessage = error.response?.data?.message || error.message || 'Có lỗi xảy ra';
        Alert.alert('Lỗi', errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  } else {
    console.log('No OTP found in params!');
    Alert.alert('Lỗi', 'Không tìm thấy OTP. Vui lòng thử lại từ đầu.', [
      { text: 'OK', onPress: () => router.replace('/(auth)/forgot-password') }
    ]);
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
              textContentType='newPassword'
              secureTextEntry={!showPassword}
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

          <Box mt={24}>
            <Box style={{ position: 'relative' }}>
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
                textContentType='newPassword'
                secureTextEntry={!showConfirmPassword}
                right={
                  <TouchableOpacity
                    onPress={() => setShowConfirmPassword(v => !v)}
                  >
                    <Ionicons
                      name={
                        showConfirmPassword ? 'eye-outline' : 'eye-off-outline'
                      }
                      size={20}
                      color={colors.text}
                    />
                  </TouchableOpacity>
                }
              />
            </Box>
          </Box>
        </Box>

        <Box mb={6}>
          <Button
            text={t('login.forgotPasswordScreen.submit')}
            variant='primary'
            rounded
            loading={isLoading}
            disabled={isLoading || !otpFromParams}
            onPress={() => {
              console.log('Button pressed!');
              handleSubmit(handleContinue)();
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}
