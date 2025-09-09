/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react-native/no-color-literals */
/* eslint-disable react-native/no-unused-styles */
import React, { useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
// import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button/Button';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';
import DiscordIcon from '@/assets/icons/DiscordIcon';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const authSchema = z.object({
  email: z.email('ⓘ Please check the format and try again'),
  password: z.string().min(6, 'ⓘ Password must be at least 6 characters'),
});

export default function LoginScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(authSchema),
    defaultValues: { email: '', password: '' },
  });

  const mutation = useMutation({
    mutationFn: data => axios.post('https://api.example.com/login', data),
    onSuccess: () => router.push('/'),
  });

  //   const onSubmit = (data) => {
  //     mutation.mutate(data);
  //   };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface }}>
      <Box mt={16} mb={32} px={24} backgroundColor={colors.surface}>
        <Box mb={2} height={40}>
          <Text fontSize={24} fontWeight='bold'>
            Welcome Back!
          </Text>
        </Box>
        <Box mt={2} height={48}>
          <Text fontSize={14}>
            Log in to access your account and continue where you left off. Enter
            your credentials to get started.
          </Text>
        </Box>
      </Box>

      <Box
        borderTopLeftRadius={24}
        borderTopRightRadius={24}
        backgroundColor={colors.background}
        flex={1}
        // padding={16}
      >
        <Box mt={32} mb={16} px={24}>
          <Input
            as={TextField}
            control={control}
            name='email'
            label='Email'
            placeholder='Enter your Email'
            error={errors.email?.message}
            keyboardType='email-address'
            autoCapitalize='none'
            innerInputWrapper={{
              borderRadius: 10,
              marginTop: 6,
            }}
          />
        </Box>
        <Box px={24}>
          <Input
            as={TextField}
            control={control}
            name='password'
            label='Password'
            placeholder='Enter your password'
            error={errors.password?.message}
            innerInputWrapper={{
              borderRadius: 10,
              marginTop: 6,
            }}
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

        <Box alignItems='flex-end' mt={16} mb={40} px={24}>
          <TouchableOpacity onPress={() => router.push('/forgot-password')}>
            <Text
              fontSize={14}
              color={colors.palette.blue[500]}
              fontWeight='semibold'
            >
              Forgot Password?
            </Text>
          </TouchableOpacity>
        </Box>
        <Box px={24} height={52}>
          <Button
            text='Login'
            variant='primary'
            rounded
            textStyle={{ fontSize: 16, fontWeight: '600', paddingVertical: 4 }}
            onPress={() => {
              router.replace('/(auth)/login');
            }}
          />
        </Box>
        {/* Discord Login */}
        <Box px={24} mt={24} mb={130} flex={1}>
          <Box flexDirection='row' alignItems='center' mb={16}>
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
              Or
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
              }}
              activeOpacity={0.8}
              onPress={() => {
                router.push('/');
              }}
            >
              <View style={{ marginRight: 10 }}>
                <DiscordIcon />
              </View>
              <Text fontSize={16} fontWeight='semibold'>
                Continue with Discord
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
            Don't have an account?{' '}
          </Text>
          <TouchableOpacity
            onPress={() => {
              router.push('/register');
            }}
          >
            <Text
              fontSize={14}
              color={colors.palette.blue[500]}
              fontWeight='semibold'
            >
              Register
            </Text>
          </TouchableOpacity>
        </Box>
      </Box>
    </SafeAreaView>
  );
}
