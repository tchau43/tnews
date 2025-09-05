import React from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useForm } from 'react-hook-form';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import { FormField } from '@/features/personal-data/components/FormField';
import { PhoneField } from '@/features/personal-data/components/PhoneField';
import { GenderField } from '@/features/personal-data/components/GenderField';
import Button from '@/components/common/Button/Button';
import { FontSize } from '@/theme/fonts';

type PersonalDataForm = {
  fullName: string;
  phoneNumber: string;
  email: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female';
};

export default function PersonalDataScreen() {
  const { colors } = useTheme();

  const { control, handleSubmit, setValue, watch } = useForm<PersonalDataForm>({
    defaultValues: {
      fullName: 'John Doe',
      phoneNumber: '123 456 789',
      email: 'johndoe@example.com',
      dateOfBirth: 'December 22, 1987',
      gender: 'Male',
    },
  });

  const genderValue = watch('gender');

  const onSubmit = (data: PersonalDataForm) => {
    console.log('submit personal data', data);
  };

  return (
    <Box style={[styles.screen, { backgroundColor: colors.surface }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Box alignItems='center' mt={16} mb={8}>
            <Box
              style={[styles.avatarWrap, { backgroundColor: colors.border }]}
            >
              <Image
                source={{
                  uri: 'https://via.placeholder.com/160/808080/FFFFFF?text=JD',
                }}
                style={styles.avatar}
                resizeMode='cover'
              />
            </Box>
          </Box>

          <FormField
            control={control}
            name='fullName'
            label='Full Name'
            placeholder='Enter your full name'
          />

          <PhoneField control={control} name='phoneNumber' />

          <FormField
            control={control}
            name='email'
            label='Email Address'
            placeholder='Enter your email'
            keyboardType='email-address'
          />

          <FormField
            control={control}
            name='dateOfBirth'
            label='Date of Birth'
            placeholder='Select date of birth'
          />

          <GenderField
            value={genderValue}
            onChange={val =>
              setValue('gender', val, {
                shouldDirty: true,
                shouldTouch: true,
                shouldValidate: true,
              })
            }
          />

          <Box mt={24} px={20} mb={16}>
            <Button
              text='Save Changes'
              onPress={handleSubmit(onSubmit)}
              style={{
                backgroundColor: colors.primary,
                borderRadius: 40,
                paddingVertical: 8,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              textStyle={{
                color: colors.onPrimary,
                fontSize: FontSize.LARGE,
                fontWeight: 'bold',
              }}
            />
          </Box>
        </ScrollView>
      </KeyboardAvoidingView>
    </Box>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  avatarWrap: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
