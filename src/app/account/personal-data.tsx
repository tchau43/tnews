import React from 'react';
import { StyleSheet, ScrollView, Image } from 'react-native';
import {
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { useForm } from 'react-hook-form';
import { useTheme } from '@react-navigation/native';
import { Box } from '@/components/common/Layout/Box';
import Input from '@/components/common/TextField/Input';
import TextField from '@/components/common/TextField/TextField';
import { PhoneField } from '@/features/personal-data/components/PhoneField';
import { GenderField } from '@/features/personal-data/components/GenderField';
import { DateField } from '@/features/personal-data/components/DateField';
import Button from '@/components/common/Button/Button';
import { FontSize } from '@/theme/fonts';
import { useTranslation } from 'react-i18next';
import { Gender } from '@/features/personal-data/types/gender';

type PersonalDataForm = {
  fullName: string;
  phoneNumber: string;
  email: string;
  dateOfBirth: string;
  gender: Gender;
};

export default function PersonalDataScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('personalData');
  const { bottom } = useSafeAreaInsets();
  const insets = useSafeAreaInsets();


  const { control, handleSubmit, setValue, watch } = useForm<PersonalDataForm>({
    defaultValues: {
      fullName: 'John Doe',
      phoneNumber: '123 456 789',
      email: 'johndoe@example.com',
      dateOfBirth: 'December 22, 1987',
      gender: Gender.MALE,
    },
  });

  const genderValue = watch('gender');
  const dateOfBirthValue = watch('dateOfBirth');

  const onSubmit = (data: PersonalDataForm) => {
    if (__DEV__) {
      // Avoid logging PII in production
      // eslint-disable-next-line no-console
      console.log('submit personal data', data);
    }
  };

  return (
    <Box flex={1} bgColor={colors.surface} pb={insets.bottom}>
      <Box backgroundColor={colors.surface} flex={1}>
        <KeyboardAvoidingView
          behavior={Platform.select({ ios: 'padding', android: 'height' })}
          style={{ flex: 1 }}
        >
          <ScrollView
            keyboardDismissMode='on-drag'
            keyboardShouldPersistTaps='handled'
            contentContainerStyle={{
              paddingHorizontal: 20,
              paddingBottom: 12,
            }}
            showsVerticalScrollIndicator={false}
          >
            <Box alignItems='center' mb={8}>
              <Box
                w={80}
                h={80}
                borderRadius={50}
                alignItems='center'
                justifyContent='center'
                backgroundColor={colors.border}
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

            <Input
              as={TextField}
              control={control}
              name='fullName'
              label={t('labels.fullName')}
              placeholder={t('placeholders.fullName')}
              innerInputWrapper={{
                backgroundColor: colors.background,
                // marginTop: -16,
                borderRadius: 12,
              }}
            />

            <PhoneField control={control} name='phoneNumber' />

            <Input
              as={TextField}
              control={control}
              name='email'
              label={t('labels.email')}
              placeholder={t('placeholders.email')}
              keyboardType='email-address'
              innerInputWrapper={{
                backgroundColor: colors.background,
                // marginTop: -16,
                borderRadius: 12,
              }}
            />

            <DateField
              value={dateOfBirthValue}
              label={t('labels.dateOfBirth')}
              placeholder={t('placeholders.dateOfBirth')}
              onChange={date => {
                setValue('dateOfBirth', date, {
                  shouldDirty: true,
                  shouldTouch: true,
                  shouldValidate: true,
                });
              }}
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
          </ScrollView>
          <Box mt={24} mb={bottom + 16} mx={24}>
            <Button
              text={t('actions.saveChanges')}
              onPress={handleSubmit(onSubmit)}
              style={{
                backgroundColor: colors.primary,
                borderRadius: 40,
                paddingVertical: 4,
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
        </KeyboardAvoidingView>
      </Box>
    </Box>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
