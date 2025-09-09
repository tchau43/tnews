/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react-native/no-color-literals */
/* eslint-disable react-native/no-unused-styles */
import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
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
import { FontSize } from '@/theme/fonts';
import { Ionicons } from '@expo/vector-icons';

const authSchema = z
  .object({
    email: z.string().email('ⓘ Please check the format and try again'),
    password: z.string().min(6, 'ⓘ Password must be at least 6 characters'),
    confirmPassword: z
      .string()
      .min(6, 'ⓘ Password must be at least 6 characters'),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'ⓘ Passwords do not match',
    path: ['confirmPassword'],
  });

export default function RegisterScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(authSchema),
    defaultValues: { email: '', password: '', confirmPassword: '' },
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
      <Box mt={16} mb={10} px={24} backgroundColor={colors.surface}>
        <Box height={40}>
          <Text fontSize={24} fontWeight='bold'>
            Join Us Today!
          </Text>
        </Box>
        <Box height={48}>
          <Text fontSize={14}>
            Create your account in a few simple steps and unlock access to
            exclusive features.
          </Text>
        </Box>
      </Box>

      <Box
        borderTopLeftRadius={24}
        borderTopRightRadius={24}
        backgroundColor={colors.background}
        flex={1}
      >
        <Box mt={32} mb={16} px={24}>
          <Input
            as={TextField}
            control={control}
            name='email'
            label='Email'
            placeholder='Your email'
            keyboardType='email-address'
            autoCapitalize='none'
            innerInputWrapper={{ borderRadius: 10, marginTop: 6 }}
          />
        </Box>
        <Box px={24}>
          <Input
            as={TextField}
            control={control}
            name='password'
            label='Password'
            placeholder='Your password'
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

        <Box px={24} mt={16}>
          <Input
            as={TextField}
            control={control}
            name='confirmPassword'
            label='Confirm Password'
            placeholder='Your password'
            error={errors.confirmPassword?.message}
            innerInputWrapper={{
              borderRadius: 10,
              marginTop: 6,
            }}
            secureTextEntry={!showConfirmPassword}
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
            text='Register'
            variant='primary'
            rounded
            textStyle={{ fontSize: 16, fontWeight: '600', paddingVertical: 4 }}
          />
        </Box>

        <Box px={24} mt={16} alignItems='center'>
          <Text fontSize={FontSize.MEDIUM}>By registering you agree to</Text>
          <Box flexDirection='row' alignItems='center' justifyContent='center'>
            <TouchableOpacity onPress={() => router.push('/term-privacy')}>
              <Text color={colors.palette.blue[500]} fontWeight='semibold'>
                Terms & Conditions{' '}
              </Text>
            </TouchableOpacity>
            <Text fontSize={FontSize.MEDIUM}>and</Text>
            <TouchableOpacity onPress={() => router.push('/term-privacy')}>
              <Text color={colors.palette.blue[500]} fontWeight='semibold'>
                {' '}
                Privacy Policy
              </Text>
            </TouchableOpacity>
          </Box>
        </Box>
        {/* Discord Login */}
        <Box px={24} mt={24} mb={58} flex={1}>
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
              <Box style={{ marginRight: 10 }}>
                <DiscordIcon />
              </Box>
              <Text fontSize={16} fontWeight='semibold'>
                Continue with Discord
              </Text>
            </TouchableOpacity>
          </Box>
        </Box>

        {/* Register Link */}
        <Box
          alignItems='center'
          mb={6}
          flexDirection='row'
          justifyContent='center'
          gap={4}
        >
          <Text fontSize={14} color={colors.textSecondary}>
            Already have an account?{' '}
          </Text>
          <TouchableOpacity onPress={() => router.push('/login')}>
            <Text fontSize={14} color={colors.primary} fontWeight='semibold'>
              Login
            </Text>
          </TouchableOpacity>
        </Box>
      </Box>
    </SafeAreaView>
  );
}
