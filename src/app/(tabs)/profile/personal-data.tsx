import React from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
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
  gender: string;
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
      {/* <Box
        pt={top}
        pb={16}
        px={20}
        style={[styles.header, { backgroundColor: colors.surface }]}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={[styles.backButton, { backgroundColor: colors.background }]}
        >
          <Feather name='arrow-left' size={22} color={colors.text} />
        </TouchableOpacity>
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          color={colors.text}
        >
          Personal Data
        </Text>
        <Box style={styles.headerSpacer} />
      </Box> */}

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Box alignItems='center' mt={16} mb={8}>
          <Box style={[styles.avatarWrap, { backgroundColor: colors.border }]}>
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
          onChange={val => setValue('gender', val)}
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
    </Box>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerSpacer: {
    width: 40,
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
  fieldContainer: {
    flexDirection: 'column',
    // gap: 0,
    // marginBottom: 16,
  },
  phoneContainer: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1,
    gap: 8,
    minWidth: 90,
  },
  phoneInput: {
    flex: 1,
  },
});
