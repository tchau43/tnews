import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import Button from '@/components/common/Button';
import { useTheme } from '@react-navigation/native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '@/components/common/Header/Header';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


export default function NewPasswordScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { colors } = useTheme();
  const { t } = useTranslation('auth');
  const insets = useSafeAreaInsets();
  const authSchema = z
    .object({
      password: z.string().min(6, t('error.passwordError')),
      confirmPassword: z
        .string()
        .min(6, t('error.passwordError')),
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

  const handleContinue = (_data: { password: string; confirmPassword: string }) => {
    router.replace('/(auth)/login');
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
            onPress={handleSubmit(handleContinue)}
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
