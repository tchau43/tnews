import React, { useEffect, useState } from 'react';
import { TouchableOpacity } from 'react-native';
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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useDiscordAuth } from '@/features/auth/hooks/useDiscordAuth';
import { storage } from '@/lib/storage';

export default function LoginScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const { t } = useTranslation('auth');
  const {top, bottom} = useSafeAreaInsets();
  const { login, isLoading: authLoading } = useAuth();
  const { loginWithDiscord, isLoading: discordLoading } = useDiscordAuth();
  const authSchema = z.object({
    email: z.email(t('error.emailError')),
    password: z.string().min(8, t('error.passwordError')),
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
  } = useForm({
    resolver: zodResolver(authSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onBlur',
  });

   useEffect(() => {
    const currentToken = storage.getString('access_token');
    const currentRefreshToken = storage.getString('refresh_token');
    const userData = storage.getString('user_data');
    
    console.log('=== LOGIN SCREEN MOUNTED ===');
    console.log('Current access token:', currentToken ? `${currentToken.substring(0, 20)}...` : 'null');
    console.log('Current refresh token:', currentRefreshToken ? `${currentRefreshToken.substring(0, 20)}...` : 'null');
    console.log('Current user data:', userData ? JSON.parse(userData) : 'null');
    console.log('==============================');
  }, []);

  const onSubmit = async (data: { email: string; password: string }) => {
    console.log('=== LOGIN ATTEMPT ===');
    console.log('Email:', data.email);
    console.log('Password length:', data.password.length);
    
    // Clear errors
    clearErrors();
    
    // Log token trước khi login
    const tokenBeforeLogin = storage.getString('access_token');
    console.log('Token before login:', tokenBeforeLogin ? `${tokenBeforeLogin.substring(0, 20)}...` : 'null');
    
    try {
      const result = await login(data);
      console.log('Login result:', result);
      
      // ← LOG TOKEN SAU KHI LOGIN
      const tokenAfterLogin = storage.getString('access_token');
      const refreshTokenAfterLogin = storage.getString('refresh_token');
      const userDataAfterLogin = storage.getString('user_data');
      
      console.log('=== LOGIN SUCCESS ===');
      console.log('Access token after login:', tokenAfterLogin ? `${tokenAfterLogin.substring(0, 30)}...` : 'null');
      console.log('Refresh token after login:', refreshTokenAfterLogin ? `${refreshTokenAfterLogin.substring(0, 30)}...` : 'null');
      console.log('User data after login:', userDataAfterLogin ? JSON.parse(userDataAfterLogin) : 'null');
      console.log('=====================');
      
      // Check nếu login thất bại
      if (result && !result.success) {
        console.log('=== LOGIN FAILED ===');
        console.log('Error:', result.error);
        
        setError('password', {
          type: 'manual',
          message: result.error || 'Email hoặc mật khẩu không đúng'
        });
      }
      
    } catch (error: any) {
      console.log('=== LOGIN ERROR ===');
      console.error('Login error:', error);
      console.error('Error status:', error.response?.status);
      console.error('Error data:', error.response?.data);
      
      setError('password', {
        type: 'manual',
        message: 'Có lỗi xảy ra khi đăng nhập'
      });
    }
  };


  return (
    <Box flex={1} bgColor={colors.surface} pt={top} pb={bottom}>
      <Box mt={16} mb={32} px={24} backgroundColor={colors.surface}>
        <Box mb={2} height={40}>
          <Text fontSize={24} fontWeight='bold'>
            {t('login.title')}
          </Text>
        </Box>
        <Box mt={2} height={48}>
          <Text fontSize={14}>{t('login.description')}</Text>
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
            label={t('login.enterEmail')}
            placeholder={t('login.enterEmail')}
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
            label={t('login.password')}
            placeholder={t('login.password')}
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
              {t('login.forgotPassword')}
            </Text>
          </TouchableOpacity>
        </Box>
        <Box px={24} height={52}>
          <Button
            text={t('login.login')}
            variant='primary'
            rounded
            textStyle={{ fontSize: 16, fontWeight: '600', paddingVertical: 4 }}
            onPress={() => {
              handleSubmit(onSubmit)();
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
              }}
              activeOpacity={0.8}
              onPress={() => {
                loginWithDiscord();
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
            {t('login.noAccount')}{' '}
          </Text>
          <TouchableOpacity
            onPress={() => {
              router.replace('/register');
            }}
          >
            <Text
              fontSize={14}
              color={colors.palette.blue[500]}
              fontWeight='semibold'
            >
              {t('login.register')}
            </Text>
          </TouchableOpacity>
        </Box>
      </Box>
    </Box>
  );
}
