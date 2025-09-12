import React, { useRef, useState } from 'react';
import { Alert, TextInput, TouchableOpacity } from 'react-native';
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

export default function OTPScreen() {
  const otpLength = 5;
  const [otp, setOtp] = useState(Array(otpLength).fill(''));
  const [isVerifying, setIsVerifying] = useState(false);
  const [otpError, setOtpError] = useState<string | null>(null);
  const { colors } = useTheme();
  const { t } = useTranslation('auth');
  const inputRefs = useRef<Array<TextInput | null>>([]);
  const isComplete = otp.every(d => d.length === 1);
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();
  const emailFromParams = params.email as string;
  const { sendForgotPasswordEmail, isLoading } = useForgotPassword();

  const handleChange = (text: string, idx: number) => {
    if (otpError) {
      setOtpError(null);
    }
    if (!/^\d*$/.test(text)) return;
    const chars = text.split('').slice(0, otpLength - idx);
    const newOtp = [...otp];
    if (chars.length > 1) {
      for (let i = 0; i < chars.length; i++) newOtp[idx + i] = chars[i];
      setOtp(newOtp);
      const next = Math.min(idx + chars.length, otpLength - 1);
      inputRefs.current[next]?.focus();
      return;
    }
    newOtp[idx] = text;
    setOtp(newOtp);
    if (text && idx < otpLength - 1) inputRefs.current[idx + 1]?.focus();
  };

  const handleResend = async () => {
    setOtpError(null);
    if (emailFromParams) {
      await sendForgotPasswordEmail({ email: emailFromParams });
      setOtp(Array(otpLength).fill(''));
      inputRefs.current[0]?.focus();
    }
  };

  const handleVerify = async () => {
    if (!isComplete) return;

    const otpString = otp.join('');

    try {
      setIsVerifying(true);
      setOtpError(null);

      router.push({
        pathname: '/(auth)/new-password',
        params: {
          otp: otpString,
          email: emailFromParams,
        },
      });
    } catch (error: any) {
      const errorData = error.response?.data;
      const errorMessage =
        errorData?.message || error.message || 'Có lỗi xảy ra';

      setOtpError(errorMessage);

      Alert.alert(t('error.otpInvalid'), errorMessage, [
        {
          text: t('error.tryAgain'),
          onPress: () => {
            setOtp(Array(otpLength).fill(''));
            inputRefs.current[0]?.focus();
          },
        },
      ]);
    } finally {
      setIsVerifying(false);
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
            style={{ marginBottom: 32 }}
          >
            {t('login.forgotPasswordScreen.enterOtp')}
          </Text>

          {/* OTP Input */}
          <Box flexDirection='row' justifyContent='center' mb={24}>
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
                  if (key === 'Backspace' && !otp[idx] && idx > 0) {
                    inputRefs.current[idx - 1]?.focus();
                  }
                }}
                maxLength={1}
                style={{
                  width: 52,
                  height: 48,
                  borderRadius: 10,
                  borderWidth: 1,
                  borderColor: digit ? colors.surface : colors.primary,
                  backgroundColor: digit
                    ? colors.background
                    : colors.palette.blue[50],
                  textAlign: 'center',
                  fontSize: 20,
                  marginHorizontal: 6,
                }}
                autoFocus={idx === 0}
              />
            ))}
          </Box>

          <Box
            flexDirection='row'
            justifyContent='center'
            alignItems='center'
            gap={4}
          >
            <Text fontSize={14} color={colors.textSecondary} align='center'>
              {t('login.forgotPasswordScreen.zeroCode')}{' '}
            </Text>

            <TouchableOpacity onPress={handleResend}>
              <Text color={colors.primary} fontWeight='semibold'>
                {t('login.forgotPasswordScreen.resend')}
              </Text>
            </TouchableOpacity>
          </Box>
        </Box>
        <Box mb={6} flex={1} justifyContent='flex-end'>
          <Button
            text={t('login.forgotPasswordScreen.verify')}
            variant='primary'
            rounded
            onPress={handleVerify}
            disabled={!isComplete || isLoading}
            loading={isLoading}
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
