import React, { useRef, useState } from 'react';
import { TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button';
import { useTheme } from '@react-navigation/native';
import { router } from 'expo-router';
import Letter from '@/components/common/Icons/Letter';
import { Header } from '@/components/common/Header/Header';

export default function OTPScreen() {
  const otpLength = 5;
  const [otp, setOtp] = useState(Array(otpLength).fill(''));
  const { colors } = useTheme();
  const inputs = Array.from({ length: otpLength }, () =>
    useRef<TextInput>(null),
  );

  const handleChange = (text: string, idx: number) => {
    if (/^\d*$/.test(text)) {
      const newOtp = [...otp];
      newOtp[idx] = text;
      setOtp(newOtp);

      if (text && idx < otpLength - 1) {
        inputs[idx + 1].current?.focus();
      }
    }
  };

  const handleResend = () => {
    // Xử lý gửi lại OTP
  };

  const handleVerify = () => {
    router.push('/(auth)/new-password');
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
            OTP Verification
          </Text>
          <Text
            fontSize={14}
            color={colors.textSecondary}
            align='center'
            style={{ marginBottom: 32 }}
          >
            Enter the OTP sent to your email to verify your identity. Once
            verified, you can proceed to reset your password.
          </Text>

          {/* OTP Input */}
          <Box flexDirection='row' justifyContent='center' mb={24}>
            {otp.map((digit, idx) => (
              <TextInput
                key={idx}
                ref={inputs[idx]}
                value={digit}
                onChangeText={text => handleChange(text, idx)}
                keyboardType='number-pad'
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
              Haven&#39;t received the code?{' '}
            </Text>

            <TouchableOpacity onPress={handleResend}>
              <Text color={colors.primary} fontWeight='semibold'>
                Resend
              </Text>
            </TouchableOpacity>
          </Box>
        </Box>
        <Box mb={6} flex={1} justifyContent='flex-end'>
          <Button
            text='Verify'
            variant='primary'
            rounded
            onPress={handleVerify}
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
