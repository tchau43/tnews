import React, { useEffect, useRef, useState } from 'react';
import { TextInput, TouchableOpacity } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button';
import { useTheme } from '@react-navigation/native';
import { router, useLocalSearchParams } from 'expo-router';
import Letter from '@/assets/icons/Letter';
import { Header } from '@/components/common/Header/Header';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useForgotPassword } from '@/features/auth/hooks/useForgotPassword';
import KeyboardView from '@/components/common/KeyboardView';

export default function OTPScreen() {
  const otpLength = 5;
  const [otp, setOtp] = useState(Array(otpLength).fill(''));
  const [otpError, setOtpError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown <= 0) return;
    const id = setInterval(() => {
      setCountdown(c => (c > 0 ? c - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [countdown]);

  const { colors } = useTheme();
  const { t } = useTranslation('auth');
  const inputRefs = useRef<Array<TextInput | null>>([]);
  const isComplete = otp.every(d => d.length === 1);
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();
  const emailFromParams = params.email as string;

  const {
    sendForgotPasswordMutation,
    isSendingEmail,
    sendEmailError,
    clearError,
  } = useForgotPassword();

  const handleChange = (text: string, idx: number) => {
    if (otpError) {
      setOtpError(null);
    }
    clearError();

    if (!/^\d*$/.test(text)) return;

    const chars = text.split('').slice(0, otpLength - idx);
    const newOtp = [...otp];

    if (chars.length > 1) {
      for (let i = 0; i < chars.length; i++) {
        if (idx + i < otpLength) {
          newOtp[idx + i] = chars[i];
        }
      }
      setOtp(newOtp);

      const nextIndex = Math.min(idx + chars.length, otpLength - 1);
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    newOtp[idx] = text;
    setOtp(newOtp);

    if (text && idx < otpLength - 1) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, idx: number) => {
    if (key === 'Backspace' && !otp[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handleResend = async () => {
    if (countdown > 0) return;

    setOtpError(null);
    clearError();

    if (!emailFromParams) {
      setOtpError(t('error.emailNotFound'));
      return;
    }

    try {
      await sendForgotPasswordMutation.mutateAsync({ email: emailFromParams });

      setOtp(Array(otpLength).fill(''));
      setCountdown(60);
      inputRefs.current[0]?.focus();
    } catch (error: any) {
      let errorMessage = t('error.failedToSendEmail');

      if (error.response?.status === 404) {
        errorMessage = t('error.emailNotFound');
      } else if (error.response?.status === 429) {
        errorMessage = t('error.tryAgain');
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      setOtpError(errorMessage);
    }
  };

  const handleVerify = async () => {
    if (!isComplete) return;

    const otpString = otp.join('');

    setOtpError(null);

    if (!/^\d{5}$/.test(otpString)) {
      setOtpError(t('error.otpInvalid'));
      return;
    }

    try {
      router.push({
        pathname: '/(auth)/new-password',
        params: {
          otp: otpString,
          email: emailFromParams,
        },
      });
    } catch (error: any) {
      console.error('Navigation error:', error);
      setOtpError(t('error.err') || 'Có lỗi xảy ra');
    }
  };

  const isLoading = isSendingEmail;

  return (
    <KeyboardView contentContainerStyle={{ flex: 1 }}>
      <Box flex={1} bgColor={colors.surface} >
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
          // pb={insets.bottom}
        >
          <Box alignItems='center' flex={1}>
            <Box
              backgroundColor={colors.palette.blue[50]}
              borderRadius={40}
              width={80}
              height={80}
              justifyContent='center'
              alignItems='center'
              mb={16}
              mt={32}
            >
              <Box
                backgroundColor={colors.primary}
                borderRadius={32}
                width={55}
                height={55}
                justifyContent='center'
                alignItems='center'
              >
                <Letter />
              </Box>
            </Box>

            <Text fontSize={20} fontWeight='bold' style={{ marginBottom: 8 }}>
              {t('login.forgotPasswordScreen.otp')}
            </Text>

            <Text
              fontSize={14}
              color={colors.textSecondary}
              align='center'
              style={{ marginBottom: 32, lineHeight: 20 }}
            >
              {t('login.forgotPasswordScreen.enterOtp')}
            </Text>

            <Box flexDirection='row' justifyContent='center' mb={16}>
              {otp.map((digit, idx) => (
                <TextInput
                  key={idx}
                  ref={el => {
                    inputRefs.current[idx] = el;
                  }}
                  value={digit}
                  onChangeText={text => handleChange(text, idx)}
                  keyboardType='number-pad'
                  textContentType='oneTimeCode'
                  autoComplete='sms-otp'
                  onKeyPress={({ nativeEvent: { key } }) => {
                    handleKeyPress(key, idx);
                  }}
                  maxLength={1}
                  editable={!isLoading}
                  style={{
                    width: 52,
                    height: 48,
                    borderRadius: 10,
                    borderWidth: 1,
                    borderColor: otpError
                      ? colors.palette.red[400]
                      : digit
                        ? colors.primary
                        : colors.border,
                    backgroundColor: digit
                      ? colors.background
                      : colors.palette.blue[50],
                    textAlign: 'center',
                    fontSize: 20,
                    marginHorizontal: 6,
                    color: isLoading ? colors.textSecondary : colors.text,
                  }}
                  autoFocus={idx === 0}
                />
              ))}
            </Box>
            {(otpError || sendEmailError) && (
              <Box mb={16} px={16}>
                <Text fontSize={12} color={colors.palette.red[500]}>
                  {otpError || sendEmailError?.message || t('error.err')}
                </Text>
              </Box>
            )}

            <Box
              flexDirection='row'
              justifyContent='center'
              alignItems='center'
              gap={4}
              mb={8}
            >
              <Text fontSize={14} color={colors.textSecondary} align='center'>
                {t('login.forgotPasswordScreen.zeroCode')}{' '}
              </Text>

              <TouchableOpacity
                onPress={handleResend}
                disabled={countdown > 0 || isLoading}
              >
                <Text
                  color={
                    countdown > 0 || isLoading
                      ? colors.textSecondary
                      : colors.primary
                  }
                  fontWeight='semibold'
                >
                  {countdown > 0
                    ? `${t('login.forgotPasswordScreen.resend')} (${countdown}s)`
                    : isLoading
                      ? t('sending') || 'Đang gửi...'
                      : t('login.forgotPasswordScreen.resend')}
                </Text>
              </TouchableOpacity>
            </Box>

            {isLoading && (
              <Box mb={16}>
                <Text fontSize={12} color={colors.primary}>
                  {t('sending')}
                </Text>
              </Box>
            )}
          </Box>

          <Box mb={6} flex={1} justifyContent='flex-end'>
            <Button
              text={t('login.forgotPasswordScreen.verify')}
              variant='primary'
              rounded
              onPress={handleVerify}
              disabled={!isComplete || isLoading}
              loading={false}
              textStyle={{
                paddingVertical: 4,
                fontSize: 16,
              }}
            />
          </Box>
        </Box>
      </Box>
    </KeyboardView>
  );
}
