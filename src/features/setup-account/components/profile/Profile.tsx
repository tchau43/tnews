import React from 'react';
import { ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useForm } from 'react-hook-form';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';
import Button from '@/components/common/Button/Button';
import { Text } from '@/components/common/Text/Text';
import Avatars from '@/assets/icons/svg/Avatars';
import { FontSize } from '@/theme/fonts';
import { useRouter } from 'expo-router';

type ProfileForm = {
  fullName: string;
  username: string;
  bio: string;
};

export default function ProfileScreen({ onNext }: { onNext: () => void }) {
  const { colors } = useTheme();
  const { bottom } = useSafeAreaInsets();
  const router = useRouter();

  const { control, handleSubmit, watch } = useForm<ProfileForm>({
    defaultValues: {
      fullName: '',
      username: '',
      bio: '',
    },
  });

  const bioValue = watch('bio');
  const bioCharCount = bioValue?.length || 0;
  const maxBioLength = 200;

  const onSubmit = (data: ProfileForm) => {
    if (__DEV__) {
      console.log('submit setup account data', data);
    }
    // onNext();
    router.push('/get-started');
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: colors.surface }}
      edges={['bottom']}
    >
      <Box backgroundColor={colors.surface} flex={1}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          <ScrollView
            keyboardShouldPersistTaps='handled'
            contentContainerStyle={{
              paddingHorizontal: 20,
              paddingTop: 40,
              paddingBottom: 12,
            }}
            showsVerticalScrollIndicator={false}
          >
            <Box alignItems='center' mb={32}>
              <Avatars
                size={64}
                backgroundColor='#D5F2FC'
                iconColor='#56CBF5'
                strokeWidth={2.66667}
              />
            </Box>

            <Input
              as={TextField}
              control={control}
              name='fullName'
              label='Full Name'
              placeholder='Full Name'
              innerInputWrapper={{
                backgroundColor: colors.background,
                borderRadius: 12,
                height: 52,
              }}
            />

            <Input
              as={TextField}
              control={control}
              name='username'
              label='Username'
              placeholder='Username'
              innerInputWrapper={{
                backgroundColor: colors.background,
                borderRadius: 12,
                height: 52,
              }}
            />

            <Box mb={16}>
              <Box position='relative'>
                <Input
                  as={TextField}
                  control={control}
                  name='bio'
                  label='Bio'
                  placeholder='Add a bio to your profile'
                  multiline
                  numberOfLines={4}
                  textAlignVertical='top'
                  maxLength={maxBioLength}
                  innerInputWrapper={{
                    backgroundColor: colors.background,
                    borderRadius: 12,
                    height: 120,
                    alignItems: 'flex-start',
                    paddingBottom: 20, // Tạo space cho counter
                  }}
                />
                <Box position='absolute' bottom={24} left={12}>
                  <Text fontSize={12} color={colors.textSecondary}>
                    {bioCharCount}/{maxBioLength}
                  </Text>
                </Box>
              </Box>
            </Box>
          </ScrollView>

          {/* <Box mx={20} mb={bottom + 24}> */}
          <Button
            text='Continue'
            onPress={handleSubmit(onSubmit)}
            style={{
              backgroundColor: colors.palette.blue[500],
              borderRadius: 40,
              // paddingVertical: 4,
              height: 56,
              alignItems: 'center',
              justifyContent: 'center',
              // marginHorizontal: 20,
              marginBottom: bottom,
            }}
            textStyle={{
              color: colors.onPrimary,
              fontSize: FontSize.LARGE,
              fontWeight: 'bold',
            }}
          />
          {/* </Box> */}
        </KeyboardAvoidingView>
      </Box>
    </SafeAreaView>
  );
}
